from django.urls import path
from .views import crear_preferencia_pago, mercadopago_webhook

urlpatterns = [
    path('crear-preferencia/', crear_preferencia_pago, name='crear_preferencia_pago'),
    path('webhook-mercadopago/', mercadopago_webhook, name='mercadopago_webhook'),
]