import json
import mercadopago
from django.conf import settings
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Compra

@csrf_exempt
def crear_preferencia_pago(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            nombre_cliente = data.get('nombre_cliente')
            email_cliente = data.get('email_cliente')
            telefono = data.get('telefono', '')
            curso_titulo = data.get('curso_titulo')
            curso_precio = data.get('curso_precio')

            # Inicializamos el SDK de Mercado Pago con el Access Token de settings
            sdk = mercadopago.SDK(settings.MERCADOPAGO_ACCESS_TOKEN)

            # Creamos la preferencia de pago
            preference_data = {
                "items": [
                    {
                        "title": curso_titulo,
                        "quantity": 1,
                        "unit_price": float(curso_precio),
                        "currency_id": "ARS"
                    }
                ],
                "payer": {
                    "name": nombre_cliente,
                    "email": email_cliente,
                },
                "back_urls": {
                    "success": "https://aprendeaturitmo.com.ar/mis-cursos",
                    "failure": "https://aprendeaturitmo.com.ar/",
                    "pending": "https://aprendeaturitmo.com.ar/",
                },
                "auto_return": "approved",
            }

            preference_response = sdk.preference().create(preference_data)

            # Verificamos si la respuesta de Mercado Pago fue exitosa (código 200 o 201)
            status_code = preference_response.get("status")
            response_body = preference_response.get("response", {})

            if status_code not in [200, 201]:
                return JsonResponse({
                    "error": f"Mercado Pago rechazó la solicitud (Código {status_code}): {response_body.get('message', response_body)}"
                }, status=400)

            # Extraemos init_point o sandbox_init_point según corresponda
            init_point = response_body.get("init_point") or response_body.get("sandbox_init_point")

            if not init_point:
                return JsonResponse({"error": "No se obtuvo 'init_point' de la respuesta de Mercado Pago."}, status=400)

            # Guardamos la compra en la base de datos de manera segura
            try:
                Compra.objects.create(
                    nombre_cliente=nombre_cliente,
                    email_cliente=email_cliente,
                    telefono=telefono,
                    curso_titulo=curso_titulo,
                    monto=curso_precio,
                )
            except Exception:
                pass

            return JsonResponse({"init_point": init_point})

        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)

    return JsonResponse({"error": "Método no permitido"}, status=405)


@csrf_exempt
def mercadopago_webhook(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            # Aquí procesarías la notificación de pago de Mercado Pago en producción
            return JsonResponse({"status": "recibido"}, status=200)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)

    return JsonResponse({"error": "Método no permitido"}, status=405)