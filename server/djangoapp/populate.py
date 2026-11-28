from .models import CarMake, CarModel


def initiate():
    data = {
        "Toyota": [("Camry", "Sedan", 2022), ("RAV4", "SUV", 2021)],
        "Honda": [("Civic", "Sedan", 2022), ("CR-V", "SUV", 2021)],
        "Ford": [("Mustang", "Coupe", 2020), ("Explorer", "SUV", 2023)],
    }
    for make_name, models in data.items():
        make, _ = CarMake.objects.get_or_create(
            name=make_name,
            defaults={"description": make_name + " vehicles"},
        )
        for model_name, body_type, year in models:
            CarModel.objects.get_or_create(
                car_make=make,
                name=model_name,
                year=year,
                defaults={"type": body_type},
            )
