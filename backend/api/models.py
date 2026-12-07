from django.db import models

class Compra(models.Model):
    nombre_cliente = models.CharField(max_length=150)
    email_cliente = models.EmailField()
    curso_titulo = models.CharField(max_length=200)
    curso_precio = models.DecimalField(max_digits=10, decimal_places=2)
    fecha_compra = models.DateTimeField(auto_now_add=True)

    # campos para mercado pago y automatizacion
    pago_aprobado = models.BooleanField(default=False)
    payment_id = models.CharField(max_length=100, blank=True, null=True)
    preference_id = models.CharField(max_length=100, blank=True, null=True)

    def __str__(self):
        return f"Compra de {self.nombre_cliente} - Curso: {self.curso_titulo} - Precio: {self.curso_precio} - Aprobado: {self.pago_aprobado}"