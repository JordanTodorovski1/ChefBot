import { GeneratedRecipe } from '@/types/recipe';
import { PREDEFINED_RECIPES_EN } from './predefinedRecipesEn';
import type { Language } from './i18n';

/**
 * High-performance predefined catalog of 100 diverse, gourmet recipes.
 * Includes traditional Balkan dishes, Italian pasta, fitness bowls, Asian wok curries, and zero-waste favorites.
 */
export const PREDEFINED_RECIPES: GeneratedRecipe[] = [
  {
    "id": "predefined-1",
    "recipe_title": "Македонско Тавче Гравче со Суви Пиперки",
    "short_description": "Традиционален македонски специјалитет запечен во глинена тава со нане и суви везани пиперки.",
    "detected_ingredients": [
      "Бел грав",
      "Кромид",
      "Суви пиперки",
      "Морков",
      "Свежо нане"
    ],
    "additional_ingredients": [
      "Масло",
      "Црвен пипер",
      "Сол",
      "Брашно"
    ],
    "prep_time": "15 мин",
    "cook_time": "45 мин",
    "difficulty": "Средно",
    "servings": "4 лица",
    "calories": "~420 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (45 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Запечете го во рерна додека не фати убава крцкава коричка на површината.",
    "detailed_ingredients": [
      {
        "item": "Сварен бел грав",
        "amount": "400g",
        "fromFridge": true
      },
      {
        "item": "Кромид",
        "amount": "2 главици",
        "fromFridge": true
      },
      {
        "item": "Суви везани пиперки",
        "amount": "4 парчиња",
        "fromFridge": true
      },
      {
        "item": "Морков",
        "amount": "1 парче",
        "fromFridge": true
      },
      {
        "item": "Свежо нане",
        "amount": "1 гранче",
        "fromFridge": true
      },
      {
        "item": "Масло",
        "amount": "3 супени лажици",
        "fromFridge": false
      },
      {
        "item": "Црвен пипер",
        "amount": "1 лажичка",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "420 kcal",
      "protein": "18g",
      "carbs": "68g",
      "fats": "8g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Македонско Т`га за Југ или Вранец",
      "description": "Полно црвено вино со богат танин",
      "pairing_notes": "Идеално ја балансира густината на запечениот грав."
    },
    "cost_savings": {
      "home_cost": "160 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "500g",
      "monthly_estimate": "5.200 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Македонско Тавче Гравче со Суви Пиперки",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Македонско Тавче Гравче со Суви Пиперки",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T21:23:29.440Z"
  },
  {
    "id": "predefined-2",
    "recipe_title": "Велешка Пастрмајлија со Свинско Месо",
    "short_description": "Автентично печиво со сочно маринирано месо, свинска маст и јајце на средина.",
    "detected_ingredients": [
      "Свинско месо",
      "Јајце",
      "Квасец",
      "Брашно",
      "Свинска маст"
    ],
    "additional_ingredients": [
      "Сол",
      "Црн бибер",
      "Црвен пипер"
    ],
    "prep_time": "20 мин",
    "cook_time": "25 мин",
    "difficulty": "Средно",
    "servings": "2 лица",
    "calories": "~580 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (25 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Намачкајте ги краевите со маст веднаш штом ја извадите од рерна за мека кора.",
    "detailed_ingredients": [
      {
        "item": "Свинско каре",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Јајце",
        "amount": "1 парче",
        "fromFridge": true
      },
      {
        "item": "Брашно",
        "amount": "300g",
        "fromFridge": false
      },
      {
        "item": "Квасец",
        "amount": "10g",
        "fromFridge": true
      },
      {
        "item": "Свинска маст",
        "amount": "2 лажици",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "580 kcal",
      "protein": "34g",
      "carbs": "62g",
      "fats": "22g"
    },
    "drink_pairing": {
      "type": "beer",
      "title": "Ладно Скопско Пиво",
      "description": "Свежо македонско светло пиво",
      "pairing_notes": "Ја гаси жедта и совршено се сложува со зачинетото печено месо."
    },
    "cost_savings": {
      "home_cost": "210 ден.",
      "restaurant_cost": "650 ден.",
      "food_saved_grams": "350g",
      "monthly_estimate": "6.500 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Велешка Пастрмајлија со Свинско Месо",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Велешка Пастрмајлија со Свинско Месо",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T20:23:29.440Z"
  },
  {
    "id": "predefined-3",
    "recipe_title": "Традиционален Селски Сатараш со Јајца",
    "short_description": "Богат ручек од динстани пиперки, домати и кромид измешани со свежи јајца.",
    "detected_ingredients": [
      "Црвени пиперки",
      "Зелени пиперки",
      "Зрели домати",
      "Кромид",
      "Јајца"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Сол",
      "Црн бибер"
    ],
    "prep_time": "10 мин",
    "cook_time": "15 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~310 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (15 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Динстајте го зеленчукот на тивок оган додека не испари вишокот течност.",
    "detailed_ingredients": [
      {
        "item": "Пиперки",
        "amount": "4 парчиња",
        "fromFridge": true
      },
      {
        "item": "Домати",
        "amount": "3 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кромид",
        "amount": "1 главица",
        "fromFridge": true
      },
      {
        "item": "Јајца",
        "amount": "3 парчиња",
        "fromFridge": true
      },
      {
        "item": "Масло",
        "amount": "2 лажици",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "310 kcal",
      "protein": "16g",
      "carbs": "18g",
      "fats": "19g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Охридско Розе",
      "description": "Лесно овошно розе вино",
      "pairing_notes": "Свежите киселини одлично одат со сочните домати."
    },
    "cost_savings": {
      "home_cost": "120 ден.",
      "restaurant_cost": "380 ден.",
      "food_saved_grams": "600g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Традиционален Селски Сатараш со Јајца",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Традиционален Селски Сатараш со Јајца",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T19:23:29.440Z"
  },
  {
    "id": "predefined-4",
    "recipe_title": "Домашна Мусака со Компири и Мелено Месо",
    "short_description": "Слоевит класичен ручек од тенко сечени компири, сочно мелено месо и златен прелив од јајца.",
    "detected_ingredients": [
      "Компири",
      "Мелено месо",
      "Кромид",
      "Јајца",
      "Млеко"
    ],
    "additional_ingredients": [
      "Масло",
      "Сол",
      "Црн пипер",
      "Чубрица"
    ],
    "prep_time": "20 мин",
    "cook_time": "40 мин",
    "difficulty": "Средно",
    "servings": "4 лица",
    "calories": "~510 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (40 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Прелијте го сосот од јајца и млеко во последните 10 минути за мека и златна кора.",
    "detailed_ingredients": [
      {
        "item": "Компири",
        "amount": "600g",
        "fromFridge": true
      },
      {
        "item": "Мелено месо",
        "amount": "350g",
        "fromFridge": true
      },
      {
        "item": "Кромид",
        "amount": "1 главица",
        "fromFridge": true
      },
      {
        "item": "Јајца",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Млеко",
        "amount": "150ml",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "510 kcal",
      "protein": "28g",
      "carbs": "44g",
      "fats": "25g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Каберне Совињон",
      "description": "Суво црвено вино со ноти на црна рибизла",
      "pairing_notes": "Ја истакнува сочноста на печеното месо и компирите."
    },
    "cost_savings": {
      "home_cost": "240 ден.",
      "restaurant_cost": "720 ден.",
      "food_saved_grams": "750g",
      "monthly_estimate": "6.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Домашна Мусака со Компири и Мелено Месо",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Домашна Мусака со Компири и Мелено Месо",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T18:23:29.440Z"
  },
  {
    "id": "predefined-5",
    "recipe_title": "Полнети Пиперки со Ориз и Зеленчук",
    "short_description": "Вкусни пиперки полнети со ароматичен ориз, моркови и билки запечени во сос од домати.",
    "detected_ingredients": [
      "Зелени пиперки",
      "Ориз",
      "Морков",
      "Кромид",
      "Доматно пире"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Сушено оригано",
      "Сол"
    ],
    "prep_time": "15 мин",
    "cook_time": "35 мин",
    "difficulty": "Лесно",
    "servings": "3 лица",
    "calories": "~360 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (35 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Затворете ги пиперките со тркалце домат или компир за оризот да остане сочен.",
    "detailed_ingredients": [
      {
        "item": "Пиперки за полнење",
        "amount": "6 парчиња",
        "fromFridge": true
      },
      {
        "item": "Ориз",
        "amount": "150g",
        "fromFridge": false
      },
      {
        "item": "Морков",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кромид",
        "amount": "1 главица",
        "fromFridge": true
      },
      {
        "item": "Доматно пире",
        "amount": "200ml",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "360 kcal",
      "protein": "9g",
      "carbs": "64g",
      "fats": "8g"
    },
    "drink_pairing": {
      "type": "tea",
      "title": "Планински македонски чај со лимон",
      "description": "Ароматичен билков чај",
      "pairing_notes": "Лесен и освежителен завршеток на традиционален посен ручек."
    },
    "cost_savings": {
      "home_cost": "130 ден.",
      "restaurant_cost": "450 ден.",
      "food_saved_grams": "550g",
      "monthly_estimate": "4.600 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Полнети Пиперки со Ориз и Зеленчук",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Полнети Пиперки со Ориз и Зеленчук",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T17:23:29.440Z"
  },
  {
    "id": "predefined-6",
    "recipe_title": "Шопска Фритата со Кравјо Сирење",
    "short_description": "Модерен спој на шопска салата и италијанска фритата од печени јајца со домати и сирење.",
    "detected_ingredients": [
      "Јајца",
      "Кравјо сирење",
      "Чери домати",
      "Краставица",
      "Маслинки"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Оригано",
      "Сол"
    ],
    "prep_time": "5 мин",
    "cook_time": "12 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~330 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (12 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Печете на умерена температура за средината да остане кремаста.",
    "detailed_ingredients": [
      {
        "item": "Јајца",
        "amount": "4 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кравјо сирење",
        "amount": "100g",
        "fromFridge": true
      },
      {
        "item": "Чери домати",
        "amount": "6 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслинки",
        "amount": "40g",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "330 kcal",
      "protein": "22g",
      "carbs": "6g",
      "fats": "24g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Ладно Смедеревка",
      "description": "Лесно цитрусно бело вино",
      "pairing_notes": "Совршено оди со сирење и домати."
    },
    "cost_savings": {
      "home_cost": "110 ден.",
      "restaurant_cost": "390 ден.",
      "food_saved_grams": "320g",
      "monthly_estimate": "4.400 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Шопска Фритата со Кравјо Сирење",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Шопска Фритата со Кравјо Сирење",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T16:23:29.440Z"
  },
  {
    "id": "predefined-7",
    "recipe_title": "Брзи Домашни Мекици со Џем и Сирење",
    "short_description": "Златни и меки пржени мекици приготвени од тесто со јогурт што не впива масло.",
    "detected_ingredients": [
      "Јогурт",
      "Јајце",
      "Брашно",
      "Сирење"
    ],
    "additional_ingredients": [
      "Сода бикарбона",
      "Сол",
      "Масло за пржење"
    ],
    "prep_time": "10 мин",
    "cook_time": "10 мин",
    "difficulty": "Лесно",
    "servings": "3 лица",
    "calories": "~390 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (10 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Додајте лажичка оцет во тестото за мекиците да не впиваат масло при пржењето.",
    "detailed_ingredients": [
      {
        "item": "Јогурт",
        "amount": "200ml",
        "fromFridge": true
      },
      {
        "item": "Јајце",
        "amount": "1 парче",
        "fromFridge": true
      },
      {
        "item": "Брашно",
        "amount": "350g",
        "fromFridge": false
      },
      {
        "item": "Кравјо сирење",
        "amount": "80g",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "390 kcal",
      "protein": "13g",
      "carbs": "52g",
      "fats": "15g"
    },
    "drink_pairing": {
      "type": "tea",
      "title": "Домашен чај од нане со мед",
      "description": "Топол освежителен чај",
      "pairing_notes": "Прекрасно се вклопува со топли мекици."
    },
    "cost_savings": {
      "home_cost": "90 ден.",
      "restaurant_cost": "320 ден.",
      "food_saved_grams": "280g",
      "monthly_estimate": "3.900 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Брзи Домашни Мекици со Џем и Сирење",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Брзи Домашни Мекици со Џем и Сирење",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T15:23:29.440Z"
  },
  {
    "id": "predefined-8",
    "recipe_title": "Турлитава со Мешан Зеленчук и Свинско",
    "short_description": "Традиционално јадење од мешани сезонски зеленчуци (модар патлиџан, бамји, компири) и сочно месо.",
    "detected_ingredients": [
      "Модар патлиџан",
      "Тиквички",
      "Компири",
      "Пиперки",
      "Свинско месо"
    ],
    "additional_ingredients": [
      "Масло",
      "Сол",
      "Алева пиперка",
      "Лук"
    ],
    "prep_time": "20 мин",
    "cook_time": "50 мин",
    "difficulty": "Средно",
    "servings": "4 лица",
    "calories": "~460 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (50 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Печете полека во земјена тава за сите сокови од зеленчукот да се спојат во богат сос.",
    "detailed_ingredients": [
      {
        "item": "Свинско месо",
        "amount": "300g",
        "fromFridge": true
      },
      {
        "item": "Модар патлиџан",
        "amount": "1 парче",
        "fromFridge": true
      },
      {
        "item": "Тиквичка",
        "amount": "1 парче",
        "fromFridge": true
      },
      {
        "item": "Компири",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Пиперка",
        "amount": "2 парчиња",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "460 kcal",
      "protein": "29g",
      "carbs": "32g",
      "fats": "24g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Македонски Мерло",
      "description": "Кадифено црвено вино со ноти на слива",
      "pairing_notes": "Ја заокружува комплексноста на печениот зеленчук и месото."
    },
    "cost_savings": {
      "home_cost": "220 ден.",
      "restaurant_cost": "680 ден.",
      "food_saved_grams": "800g",
      "monthly_estimate": "6.400 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Турлитава со Мешан Зеленчук и Свинско",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Турлитава со Мешан Зеленчук и Свинско",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T14:23:29.440Z"
  },
  {
    "id": "predefined-9",
    "recipe_title": "Пржени Пиперки со Лук и Кисело Млеко",
    "short_description": "Омилен летен специјалитет од пржени пиперки прелиени со густо кисело млеко и свеж лук.",
    "detected_ingredients": [
      "Зелени пиперки",
      "Кисело млеко",
      "Лук",
      "Магдонос"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Морска сол"
    ],
    "prep_time": "5 мин",
    "cook_time": "10 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~250 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (10 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Излупете ги пиперките додека се уште топли за да бидат екстра меки.",
    "detailed_ingredients": [
      {
        "item": "Пиперки",
        "amount": "6 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кисело млеко",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "3 чешниња",
        "fromFridge": true
      },
      {
        "item": "Магдонос",
        "amount": "половина китка",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "250 kcal",
      "protein": "9g",
      "carbs": "14g",
      "fats": "18g"
    },
    "drink_pairing": {
      "type": "mocktail",
      "title": "Лимонада со ѓумбир и нане",
      "description": "Студена цитрусна лимонада",
      "pairing_notes": "Освежува после пржените пиперки со лук."
    },
    "cost_savings": {
      "home_cost": "95 ден.",
      "restaurant_cost": "290 ден.",
      "food_saved_grams": "400g",
      "monthly_estimate": "3.600 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Пржени Пиперки со Лук и Кисело Млеко",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Пржени Пиперки со Лук и Кисело Млеко",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1484723091739-00a69a997ef2?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T13:23:29.440Z"
  },
  {
    "id": "predefined-10",
    "recipe_title": "Пита со Праз и Свежо Сирење",
    "short_description": "Крцкава домашна пита со динстан сладок праз и дробено македонско сирење.",
    "detected_ingredients": [
      "Кори за пита",
      "Праз",
      "Кравјо сирење",
      "Јајца",
      "Јогурт"
    ],
    "additional_ingredients": [
      "Масло",
      "Сол",
      "Сусам"
    ],
    "prep_time": "20 мин",
    "cook_time": "35 мин",
    "difficulty": "Средно",
    "servings": "4 лица",
    "calories": "~440 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (35 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Динстајте го празот на тивок оган додека не стане целосно мек и сладок.",
    "detailed_ingredients": [
      {
        "item": "Кори за пита",
        "amount": "400g",
        "fromFridge": true
      },
      {
        "item": "Праз",
        "amount": "3 струка",
        "fromFridge": true
      },
      {
        "item": "Кравјо сирење",
        "amount": "200g",
        "fromFridge": true
      },
      {
        "item": "Јајца",
        "amount": "2 парчиња",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "440 kcal",
      "protein": "17g",
      "carbs": "49g",
      "fats": "20g"
    },
    "drink_pairing": {
      "type": "mocktail",
      "title": "Ајран со малку морска сол",
      "description": "Традиционален освежителен напиток од јогурт",
      "pairing_notes": "Класичен партнер на секоја топла пита."
    },
    "cost_savings": {
      "home_cost": "150 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "500g",
      "monthly_estimate": "4.900 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Пита со Праз и Свежо Сирење",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Пита со Праз и Свежо Сирење",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T12:23:29.440Z"
  },
  {
    "id": "predefined-11",
    "recipe_title": "Чорба од Спанаќ со Јајце и Кисело Млеко",
    "short_description": "Топла, кремаста и витаминска чорба од свеж спанаќ, ориз и лимонов сок.",
    "detected_ingredients": [
      "Свеж спанаќ",
      "Ориз",
      "Јајце",
      "Кисело млеко",
      "Кромид"
    ],
    "additional_ingredients": [
      "Путер",
      "Сол",
      "Црн бибер",
      "Лимон"
    ],
    "prep_time": "10 мин",
    "cook_time": "20 мин",
    "difficulty": "Лесно",
    "servings": "3 лица",
    "calories": "~210 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (20 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Изматете го јајцето со киселото млеко и постепено додавајте топла супа пред да заматите.",
    "detailed_ingredients": [
      {
        "item": "Спанаќ",
        "amount": "300g",
        "fromFridge": true
      },
      {
        "item": "Ориз",
        "amount": "50g",
        "fromFridge": false
      },
      {
        "item": "Јајце",
        "amount": "1 парче",
        "fromFridge": true
      },
      {
        "item": "Кисело млеко",
        "amount": "100g",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "210 kcal",
      "protein": "11g",
      "carbs": "22g",
      "fats": "9g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Ризлинг",
      "description": "Суво бело вино со цитрусни нијанси",
      "pairing_notes": "Ја балансира железната свежина на спанаќот."
    },
    "cost_savings": {
      "home_cost": "80 ден.",
      "restaurant_cost": "260 ден.",
      "food_saved_grams": "350g",
      "monthly_estimate": "3.200 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Чорба од Спанаќ со Јајце и Кисело Млеко",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Чорба од Спанаќ со Јајце и Кисело Млеко",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T11:23:29.440Z"
  },
  {
    "id": "predefined-12",
    "recipe_title": "Печен Грав со Домашни Колбаси",
    "short_description": "Зимски ручек полн со енергија: густ печен грав со чадени колбаси и запечен кромид.",
    "detected_ingredients": [
      "Бел грав",
      "Чадени колбаси",
      "Кромид",
      "Лук",
      "Доматно пире"
    ],
    "additional_ingredients": [
      "Масло",
      "Алева пиперка",
      "Бибер"
    ],
    "prep_time": "10 мин",
    "cook_time": "35 мин",
    "difficulty": "Лесно",
    "servings": "3 лица",
    "calories": "~540 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (35 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Засечете ги колбасите пред печење за да ги пуштат ароматичните сокови во гравот.",
    "detailed_ingredients": [
      {
        "item": "Сварен грав",
        "amount": "450g",
        "fromFridge": true
      },
      {
        "item": "Колбаси",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Кромид",
        "amount": "2 главици",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "2 чешниња",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "540 kcal",
      "protein": "31g",
      "carbs": "48g",
      "fats": "26g"
    },
    "drink_pairing": {
      "type": "beer",
      "title": "Темно Скопско Пиво",
      "description": "Карамелизирано полно темно пиво",
      "pairing_notes": "Се вклопува фантастично со чадените колбаси."
    },
    "cost_savings": {
      "home_cost": "190 ден.",
      "restaurant_cost": "600 ден.",
      "food_saved_grams": "450g",
      "monthly_estimate": "5.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Печен Грав со Домашни Колбаси",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Печен Грав со Домашни Колбаси",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T10:23:29.440Z"
  },
  {
    "id": "predefined-13",
    "recipe_title": "Полнет Модар Патлиџан со Зеленчук и Сирење",
    "short_description": "Чамчиња од модар патлиџан запечени со фил од домати, пиперка и растопено сирење.",
    "detected_ingredients": [
      "Модар патлиџан",
      "Домати",
      "Кравјо сирење",
      "Кромид",
      "Лук"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Оригано",
      "Сол"
    ],
    "prep_time": "15 мин",
    "cook_time": "30 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~290 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (30 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Посолете го исечениот модар патлиџан 15 минути пред готвење за да ја пушти горчината.",
    "detailed_ingredients": [
      {
        "item": "Модар патлиџан",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Домати",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кравјо сирење",
        "amount": "120g",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "2 чешниња",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "290 kcal",
      "protein": "15g",
      "carbs": "19g",
      "fats": "18g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Шардоне Барик",
      "description": "Бело вино со ноти на путер и даб",
      "pairing_notes": "Ја следи кремастата структура на печениот патлиџан."
    },
    "cost_savings": {
      "home_cost": "125 ден.",
      "restaurant_cost": "420 ден.",
      "food_saved_grams": "480g",
      "monthly_estimate": "4.500 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Полнет Модар Патлиџан со Зеленчук и Сирење",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Полнет Модар Патлиџан со Зеленчук и Сирење",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T09:23:29.440Z"
  },
  {
    "id": "predefined-14",
    "recipe_title": "Пиндзур Брускети со Запечен Леб",
    "short_description": "Крцкави парчиња стар леб премачкани со лук и свеж домашен пинџур од печени пиперки.",
    "detected_ingredients": [
      "Стар леб",
      "Печени пиперки",
      "Печен модар патлиџан",
      "Лук",
      "Фета сирење"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Сол"
    ],
    "prep_time": "5 мин",
    "cook_time": "8 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~240 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (8 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Испечете го лебот на сува тава додека не стане златен пред да ставите пинџур.",
    "detailed_ingredients": [
      {
        "item": "Леб",
        "amount": "4 кришки",
        "fromFridge": false
      },
      {
        "item": "Печени пиперки",
        "amount": "3 парчиња",
        "fromFridge": true
      },
      {
        "item": "Сирење",
        "amount": "60g",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "1 чешне",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "240 kcal",
      "protein": "9g",
      "carbs": "34g",
      "fats": "8g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Александрија Бело",
      "description": "Свежо суво бело вино",
      "pairing_notes": "Одлично мезе со чаша ладно бело вино."
    },
    "cost_savings": {
      "home_cost": "70 ден.",
      "restaurant_cost": "240 ден.",
      "food_saved_grams": "300g",
      "monthly_estimate": "2.900 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Пиндзур Брускети со Запечен Леб",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Пиндзур Брускети со Запечен Леб",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T08:23:29.440Z"
  },
  {
    "id": "predefined-15",
    "recipe_title": "Ѓомлезе со Домашен Јогурт",
    "short_description": "Охридски кулинарски бисер од тенки корички печени под сач со мирис на путер.",
    "detected_ingredients": [
      "Брашно",
      "Вода",
      "Масло",
      "Јогурт"
    ],
    "additional_ingredients": [
      "Сол"
    ],
    "prep_time": "15 мин",
    "cook_time": "45 мин",
    "difficulty": "Средно",
    "servings": "4 лица",
    "calories": "~380 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (45 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Печете го секој слој тенко за да добиете карактеристични крцкави листови.",
    "detailed_ingredients": [
      {
        "item": "Брашно",
        "amount": "500g",
        "fromFridge": false
      },
      {
        "item": "Масло",
        "amount": "100ml",
        "fromFridge": false
      },
      {
        "item": "Јогурт за послужување",
        "amount": "250ml",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "380 kcal",
      "protein": "8g",
      "carbs": "56g",
      "fats": "14g"
    },
    "drink_pairing": {
      "type": "mocktail",
      "title": "Ладен планински чај со малина",
      "description": "Студен чај со диви малини",
      "pairing_notes": "Го балансира путерестиот вкус на тестото."
    },
    "cost_savings": {
      "home_cost": "90 ден.",
      "restaurant_cost": "350 ден.",
      "food_saved_grams": "400g",
      "monthly_estimate": "3.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Ѓомлезе со Домашен Јогурт",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Ѓомлезе со Домашен Јогурт",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T07:23:29.440Z"
  },
  {
    "id": "predefined-16",
    "recipe_title": "Печени Компири со Рузмарин и Лук",
    "short_description": "Крцкави однадвор, меки одвнатре компирчиња зачинети со свеж рузмарин и морска сол.",
    "detected_ingredients": [
      "Компири",
      "Свеж рузмарин",
      "Лук"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Крупна сол",
      "Бибер"
    ],
    "prep_time": "10 мин",
    "cook_time": "25 мин",
    "difficulty": "Лесно",
    "servings": "3 лица",
    "calories": "~270 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (25 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Прво сварете ги компирите 5 минути во вода со сода, па испечете ги за максимална крцкавост.",
    "detailed_ingredients": [
      {
        "item": "Компири",
        "amount": "600g",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "4 чешниња",
        "fromFridge": true
      },
      {
        "item": "Рузмарин",
        "amount": "2 гранчиња",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "270 kcal",
      "protein": "5g",
      "carbs": "44g",
      "fats": "9g"
    },
    "drink_pairing": {
      "type": "beer",
      "title": "Златен Крафт Пилснер",
      "description": "Крцкаво лагер пиво",
      "pairing_notes": "Сувиот финиш на пивото оди рака под рака со печените компири."
    },
    "cost_savings": {
      "home_cost": "75 ден.",
      "restaurant_cost": "260 ден.",
      "food_saved_grams": "550g",
      "monthly_estimate": "3.100 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Печени Компири со Рузмарин и Лук",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Печени Компири со Рузмарин и Лук",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T06:23:29.440Z"
  },
  {
    "id": "predefined-17",
    "recipe_title": "Домашен Ајвар Омлет со Овчо Сирење",
    "short_description": "Енергетски појадок за 5 минути: јајца матени со две лажици благ ајвар и овчо сирење.",
    "detected_ingredients": [
      "Јајца",
      "Домашен ајвар",
      "Овчо сирење",
      "Магдонос"
    ],
    "additional_ingredients": [
      "Путер",
      "Црн бибер"
    ],
    "prep_time": "3 мин",
    "cook_time": "5 мин",
    "difficulty": "Лесно",
    "servings": "1 лице",
    "calories": "~350 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (5 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Додајте го ајварот директно во јајцата пред да ги ставите во тавата за хомоген крем.",
    "detailed_ingredients": [
      {
        "item": "Јајца",
        "amount": "3 парчиња",
        "fromFridge": true
      },
      {
        "item": "Ајвар",
        "amount": "2 супени лажици",
        "fromFridge": true
      },
      {
        "item": "Овчо сирење",
        "amount": "50g",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "350 kcal",
      "protein": "23g",
      "carbs": "5g",
      "fats": "26g"
    },
    "drink_pairing": {
      "type": "tea",
      "title": "Зелен чај со нане",
      "description": "Чист антиоксидантен зелен чај",
      "pairing_notes": "Го буди телото заедно со јајцата и ајварот."
    },
    "cost_savings": {
      "home_cost": "85 ден.",
      "restaurant_cost": "280 ден.",
      "food_saved_grams": "200g",
      "monthly_estimate": "3.400 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Домашен Ајвар Омлет со Овчо Сирење",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Домашен Ајвар Омлет со Овчо Сирење",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T05:23:29.440Z"
  },
  {
    "id": "predefined-18",
    "recipe_title": "Ќофтиња во Богат Доматен Сос",
    "short_description": "Сочни ќофтиња од мелено месо крчкани во домашен сос од домати, лук и босилек.",
    "detected_ingredients": [
      "Мелено месо",
      "Доматно пире",
      "Кромид",
      "Јајце",
      "Лебни трошки"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Босилек",
      "Сол",
      "Бибер"
    ],
    "prep_time": "15 мин",
    "cook_time": "25 мин",
    "difficulty": "Лесно",
    "servings": "3 лица",
    "calories": "~460 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (25 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Пропржете ги ќофтињата кратко на силен оган пред да го истурите доматниот сос.",
    "detailed_ingredients": [
      {
        "item": "Мелено месо",
        "amount": "350g",
        "fromFridge": true
      },
      {
        "item": "Доматно пире",
        "amount": "300ml",
        "fromFridge": true
      },
      {
        "item": "Кромид",
        "amount": "1 главица",
        "fromFridge": true
      },
      {
        "item": "Јајце",
        "amount": "1 парче",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "460 kcal",
      "protein": "30g",
      "carbs": "22g",
      "fats": "28g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Македонски Станушина",
      "description": "Автохтоно светло црвено вино со ноти на јагода",
      "pairing_notes": "Ја прати сладоста на зготвените домати."
    },
    "cost_savings": {
      "home_cost": "210 ден.",
      "restaurant_cost": "620 ден.",
      "food_saved_grams": "450g",
      "monthly_estimate": "5.900 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Ќофтиња во Богат Доматен Сос",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Ќофтиња во Богат Доматен Сос",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1499028344343-cd173efc68a9?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T04:23:29.440Z"
  },
  {
    "id": "predefined-19",
    "recipe_title": "Посна Сарма со Ориз и Ореви",
    "short_description": "Свиткани листови кисела зелка полнети со фил од кромид, ориз, мелени ореви и пипер.",
    "detected_ingredients": [
      "Листови кисела зелка",
      "Ориз",
      "Кромид",
      "Ореви"
    ],
    "additional_ingredients": [
      "Масло",
      "Црвен пипер",
      "Ловоров лист"
    ],
    "prep_time": "25 мин",
    "cook_time": "60 мин",
    "difficulty": "Средно",
    "servings": "4 лица",
    "calories": "~370 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (60 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Крчкајте ги сармите на тивок оган со чинија одозгора за да не се одвиткаат.",
    "detailed_ingredients": [
      {
        "item": "Кисела зелка",
        "amount": "10 листови",
        "fromFridge": true
      },
      {
        "item": "Ориз",
        "amount": "200g",
        "fromFridge": false
      },
      {
        "item": "Ореви",
        "amount": "80g",
        "fromFridge": true
      },
      {
        "item": "Кромид",
        "amount": "2 главици",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "370 kcal",
      "protein": "9g",
      "carbs": "52g",
      "fats": "15g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Вранец Барик Резерва",
      "description": "Тешко рубин црвено вино",
      "pairing_notes": "Киселоста на зелката бара силно и комплексно црвено вино."
    },
    "cost_savings": {
      "home_cost": "180 ден.",
      "restaurant_cost": "550 ден.",
      "food_saved_grams": "600g",
      "monthly_estimate": "5.100 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Посна Сарма со Ориз и Ореви",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Посна Сарма со Ориз и Ореви",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T03:23:29.440Z"
  },
  {
    "id": "predefined-20",
    "recipe_title": "Свински Ребра со Печен Кромид и Домати",
    "short_description": "Меки ребра што се одвојуваат од коска, печени во рерна со кромид и рузмарин.",
    "detected_ingredients": [
      "Свински ребра",
      "Кромид",
      "Домати",
      "Лук"
    ],
    "additional_ingredients": [
      "Масло",
      "Сол",
      "Бибер",
      "Рузмарин"
    ],
    "prep_time": "10 мин",
    "cook_time": "60 мин",
    "difficulty": "Лесно",
    "servings": "3 лица",
    "calories": "~620 kcal",
    "instructions": [
      "Подгответе ги свежите состојки од фрижидерот и исечкајте ги според рецептот.",
      "Загрејте ја тавата или рерната на умерена температура.",
      "Соединете ги главните состојки и гответе според наведеното време (60 мин).",
      "Послужете топло со приложениот сомелиерски пијалак и уживајте!"
    ],
    "chef_tip": "Покријте со фолија првите 40 минути, а потоа откријте за да добијат карамелизирана коричка.",
    "detailed_ingredients": [
      {
        "item": "Свински ребра",
        "amount": "500g",
        "fromFridge": true
      },
      {
        "item": "Кромид",
        "amount": "3 главици",
        "fromFridge": true
      },
      {
        "item": "Домати",
        "amount": "2 парчиња",
        "fromFridge": true
      }
    ],
    "nutrition": {
      "calories": "620 kcal",
      "protein": "38g",
      "carbs": "14g",
      "fats": "46g"
    },
    "drink_pairing": {
      "type": "beer",
      "title": "Крафт Ипа Пиво",
      "description": "Ароматично пиво со хмељ",
      "pairing_notes": "Хмељот совршено ја сече маснотијата на ребрата."
    },
    "cost_savings": {
      "home_cost": "280 ден.",
      "restaurant_cost": "890 ден.",
      "food_saved_grams": "600g",
      "monthly_estimate": "7.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Свински Ребра со Печен Кромид и Домати",
        "lunch": "Лесна супа и салата",
        "dinner": "Топол запечен оброк"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со зеленчук",
        "lunch": "Свински Ребра со Печен Кромид и Домати",
        "dinner": "Лесна брускета со лук"
      },
      {
        "day": "Ден 3",
        "breakfast": "Тост со путер и чај",
        "lunch": "Динстан зеленчук",
        "dinner": "Фритата од остатоци"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T02:23:29.440Z"
  },
  {
    "id": "predefined-21",
    "recipe_title": "Класична Шпагети Карбонара со Панчета",
    "short_description": "Кремаста италијанска класика со жолчки, пекорино сирење и крцкава панчета без павлака.",
    "detected_ingredients": [
      "Шпагети",
      "Панчета / Сланина",
      "Јајца",
      "Пармезан"
    ],
    "additional_ingredients": [
      "Црн бибер",
      "Сол"
    ],
    "prep_time": "10 мин",
    "cook_time": "12 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~520 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Шпагети и Панчета / Сланина) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 12 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Тргнете ја тавата од оган пред да ги додадете јајцата за да не добиете кајгана.",
    "detailed_ingredients": [
      {
        "item": "Шпагети",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Панчета / Сланина",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Јајца",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Пармезан",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Црн бибер",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "520 kcal",
      "protein": "17g",
      "carbs": "39g",
      "fats": "21g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Класична Шпагети Карбонара со Панчета",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Класична Шпагети Карбонара со Панчета",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T01:23:29.440Z"
  },
  {
    "id": "predefined-22",
    "recipe_title": "Кремасто Ризото со Шумски Печурки",
    "short_description": "Арборио ориз сварен во зеленчуков бујон со печурки, путер и пармезан.",
    "detected_ingredients": [
      "Арборио ориз",
      "Шампињони / Печурки",
      "Путер",
      "Пармезан",
      "Лук"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Сол",
      "Бибер"
    ],
    "prep_time": "10 мин",
    "cook_time": "20 мин",
    "difficulty": "Средно",
    "servings": "2 лица",
    "calories": "~410 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Арборио ориз и Шампињони / Печурки) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 20 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Додавајте го топлиот бујон лажица по лажица постојано мешајќи.",
    "detailed_ingredients": [
      {
        "item": "Арборио ориз",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Шампињони / Печурки",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Путер",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Пармезан",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Бибер",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "410 kcal",
      "protein": "23g",
      "carbs": "44g",
      "fats": "21g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Кремасто Ризото со Шумски Печурки",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Кремасто Ризото со Шумски Печурки",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-30T00:23:29.440Z"
  },
  {
    "id": "predefined-23",
    "recipe_title": "Капрезе Њоки со Моцарела и Босилек",
    "short_description": "Брзи запечени компирови њоки во доматен сос со растопени топчиња свежа моцарела.",
    "detected_ingredients": [
      "Њоки",
      "Чери домати",
      "Свежа моцарела",
      "Свеж босилек"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Сол"
    ],
    "prep_time": "5 мин",
    "cook_time": "10 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~380 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Њоки и Чери домати) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Ставете ги под горниот грејач во рерна 3 минути за моцарелата да фати кафеави точки.",
    "detailed_ingredients": [
      {
        "item": "Њоки",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Чери домати",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Свежа моцарела",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Свеж босилек",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "380 kcal",
      "protein": "30g",
      "carbs": "30g",
      "fats": "18g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Капрезе Њоки со Моцарела и Босилек",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Капрезе Њоки со Моцарела и Босилек",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T23:23:29.440Z"
  },
  {
    "id": "predefined-24",
    "recipe_title": "Шпагети Aglio e Olio со Лук и Маслиново Масло",
    "short_description": "Наједноставната и највкусна паста на светот со екстра девствено масло, лук и магдонос.",
    "detected_ingredients": [
      "Шпагети",
      "Свеж лук",
      "Свеж магдонос",
      "Чили снегулки"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Сол"
    ],
    "prep_time": "3 мин",
    "cook_time": "8 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~360 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Шпагети и Свеж лук) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 8 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Внимавајте лукот да не потемни при пржењето за да не добие горчлив вкус.",
    "detailed_ingredients": [
      {
        "item": "Шпагети",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Свеж лук",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Свеж магдонос",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Чили снегулки",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "360 kcal",
      "protein": "22g",
      "carbs": "39g",
      "fats": "12g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Шпагети Aglio e Olio со Лук и Маслиново Масло",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Шпагети Aglio e Olio со Лук и Маслиново Масло",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T22:23:29.440Z"
  },
  {
    "id": "predefined-25",
    "recipe_title": "Пенне Ала Арабијата со Свежи Домати",
    "short_description": "Пикантна италијанска паста во богат сос од зрели домати, лук и луто пиперче.",
    "detected_ingredients": [
      "Пенне паста",
      "Домати",
      "Лук",
      "Лута пиперка"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Сол",
      "Босилек"
    ],
    "prep_time": "5 мин",
    "cook_time": "12 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~390 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Пенне паста и Домати) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 12 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Додајте неколку капки ладно цедено масло пред самото послужување.",
    "detailed_ingredients": [
      {
        "item": "Пенне паста",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Домати",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лута пиперка",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Босилек",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "390 kcal",
      "protein": "20g",
      "carbs": "30g",
      "fats": "11g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Пенне Ала Арабијата со Свежи Домати",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Пенне Ала Арабијата со Свежи Домати",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1484723091739-00a69a997ef2?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T21:23:29.440Z"
  },
  {
    "id": "predefined-26",
    "recipe_title": "Таљатели со Лосос и Бел Сос",
    "short_description": "Широки таљатели тестенини со парчиња свеж лосос, лимон и кремаста павлака за готвење.",
    "detected_ingredients": [
      "Таљатели",
      "Филе од лосос",
      "Павлака за готвење",
      "Лимон",
      "Копар"
    ],
    "additional_ingredients": [
      "Путер",
      "Сол",
      "Бел бибер"
    ],
    "prep_time": "10 мин",
    "cook_time": "12 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~480 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Таљатели и Филе од лосос) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 12 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Гответе го лососот кратко за да остане сочен и нежен.",
    "detailed_ingredients": [
      {
        "item": "Таљатели",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Филе од лосос",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Павлака за готвење",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лимон",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Копар",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Путер",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Бел бибер",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "480 kcal",
      "protein": "24g",
      "carbs": "26g",
      "fats": "14g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Таљатели со Лосос и Бел Сос",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Таљатели со Лосос и Бел Сос",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T20:23:29.441Z"
  },
  {
    "id": "predefined-27",
    "recipe_title": "Домашна Маргарита Пица со Крцкаво Тесто",
    "short_description": "Тенко и крцкаво тесто премачкано со доматен сос, свежа моцарела и листови босилек.",
    "detected_ingredients": [
      "Тесто за пица",
      "Доматно пире",
      "Моцарела",
      "Босилек"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Оригано"
    ],
    "prep_time": "10 мин",
    "cook_time": "12 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~450 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Тесто за пица и Доматно пире) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 12 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Загрејте го плехот во рерната на максимум пред да ја спуштите пицата за крцкаво дно.",
    "detailed_ingredients": [
      {
        "item": "Тесто за пица",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Доматно пире",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Моцарела",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Босилек",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Оригано",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "450 kcal",
      "protein": "33g",
      "carbs": "49g",
      "fats": "17g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Домашна Маргарита Пица со Крцкаво Тесто",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Домашна Маргарита Пица со Крцкаво Тесто",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T19:23:29.441Z"
  },
  {
    "id": "predefined-28",
    "recipe_title": "Мезе Фокача со Рузмарин и Морска Сол",
    "short_description": "Воздушест италијански леб со длабоки вдлабнатини полни со маслиново масло и рузмарин.",
    "detected_ingredients": [
      "Брашно",
      "Квасец",
      "Свеж рузмарин"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Крупна морска сол"
    ],
    "prep_time": "15 мин",
    "cook_time": "20 мин",
    "difficulty": "Лесно",
    "servings": "4 лица",
    "calories": "~290 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Брашно и Квасец) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 20 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Направете длабоки дупки со прстите пред печење за маслото да навлезе внатре.",
    "detailed_ingredients": [
      {
        "item": "Брашно",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Квасец",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Свеж рузмарин",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Крупна морска сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "290 kcal",
      "protein": "26g",
      "carbs": "29g",
      "fats": "10g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Мезе Фокача со Рузмарин и Морска Сол",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Мезе Фокача со Рузмарин и Морска Сол",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T18:23:29.441Z"
  },
  {
    "id": "predefined-29",
    "recipe_title": "Лингвини со Морски Плодови и Бел Сос",
    "short_description": "Лингвини со ракчиња и школки во бел сос од лук, магдонос и неколку капки бело вино.",
    "detected_ingredients": [
      "Лингвини",
      "Ракчиња",
      "Школки",
      "Лук",
      "Магдонос"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Сол",
      "Бибер"
    ],
    "prep_time": "10 мин",
    "cook_time": "15 мин",
    "difficulty": "Средно",
    "servings": "2 лица",
    "calories": "~430 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Лингвини и Ракчиња) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 15 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Додајте ги морските плодови на самиот крај за да не станат жилави.",
    "detailed_ingredients": [
      {
        "item": "Лингвини",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Ракчиња",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Школки",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Магдонос",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Бибер",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "430 kcal",
      "protein": "25g",
      "carbs": "35g",
      "fats": "14g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Лингвини со Морски Плодови и Бел Сос",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Лингвини со Морски Плодови и Бел Сос",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T17:23:29.441Z"
  },
  {
    "id": "predefined-30",
    "recipe_title": "Лазања со Болоњезе Сос и Бешамел",
    "short_description": "Слоевити кори за лазања со бавно крчкан болоњезе сос, свиленкаст бешамел и пармезан.",
    "detected_ingredients": [
      "Кори за лазања",
      "Мелено месо",
      "Млеко",
      "Путер",
      "Кашкавал"
    ],
    "additional_ingredients": [
      "Брашно",
      "Мускатно оревче",
      "Сол"
    ],
    "prep_time": "20 мин",
    "cook_time": "40 мин",
    "difficulty": "Средно",
    "servings": "4 лица",
    "calories": "~580 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Кори за лазања и Мелено месо) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 40 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Оставете ја лазањата да одмори 15 минути по печењето за полесно да се сече на коцки.",
    "detailed_ingredients": [
      {
        "item": "Кори за лазања",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Мелено месо",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Млеко",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Путер",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кашкавал",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Брашно",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Мускатно оревче",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "580 kcal",
      "protein": "25g",
      "carbs": "38g",
      "fats": "18g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Лазања со Болоњезе Сос и Бешамел",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Лазања со Болоњезе Сос и Бешамел",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T16:23:29.441Z"
  },
  {
    "id": "predefined-31",
    "recipe_title": "Киноа Боул со Печено Пилешко и Авокадо",
    "short_description": "Фитнес боул богат со протеини: сварена киноа, сочно пилешко, свежо авокадо и спанаќ.",
    "detected_ingredients": [
      "Киноа",
      "Пилешки гради",
      "Авокадо",
      "Бејби спанаќ",
      "Чери домати"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Лимонов сок",
      "Сол"
    ],
    "prep_time": "10 мин",
    "cook_time": "15 мин",
    "difficulty": "Лесно",
    "servings": "1 лице",
    "calories": "~420 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Киноа и Пилешки гради) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 15 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Испечете го пилешкото на грил тава со малку оригано и сок од лимон.",
    "detailed_ingredients": [
      {
        "item": "Киноа",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Пилешки гради",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Авокадо",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Бејби спанаќ",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Чери домати",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Лимонов сок",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "420 kcal",
      "protein": "31g",
      "carbs": "31g",
      "fats": "17g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Киноа Боул со Печено Пилешко и Авокадо",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Киноа Боул со Печено Пилешко и Авокадо",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T15:23:29.441Z"
  },
  {
    "id": "predefined-32",
    "recipe_title": "Лосос на Скара со Аспарагус и Лимон",
    "short_description": "Крцкаво филе од лосос со крцкав аспарагус на путер и прелив од лимон и лук.",
    "detected_ingredients": [
      "Филе од лосос",
      "Свеж аспарагус",
      "Лимон",
      "Лук"
    ],
    "additional_ingredients": [
      "Путер",
      "Маслиново масло",
      "Морска сол"
    ],
    "prep_time": "5 мин",
    "cook_time": "12 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~460 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Филе од лосос и Свеж аспарагус) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 12 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Печете го лососот прво на страната со кожа 4 минути за совршена крцкавост.",
    "detailed_ingredients": [
      {
        "item": "Филе од лосос",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Свеж аспарагус",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Лимон",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Путер",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Морска сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "460 kcal",
      "protein": "34g",
      "carbs": "50g",
      "fats": "12g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Лосос на Скара со Аспарагус и Лимон",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Лосос на Скара со Аспарагус и Лимон",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T14:23:29.441Z"
  },
  {
    "id": "predefined-33",
    "recipe_title": "Цезар Салата со Грил Пилешко",
    "short_description": "Хрупкава ајсберг салата со печени пилешки ленти, крцкави кротони и домашен Цезар прелив.",
    "detected_ingredients": [
      "Ајсберг салата",
      "Пилешки гради",
      "Пармезан",
      "Јогурт"
    ],
    "additional_ingredients": [
      "Кротони",
      "Маслиново масло",
      "Лимон"
    ],
    "prep_time": "10 мин",
    "cook_time": "10 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~380 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Ајсберг салата и Пилешки гради) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Направете го преливот со јогурт и сенф за помалку калории и повеќе свежина.",
    "detailed_ingredients": [
      {
        "item": "Ајсберг салата",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Пилешки гради",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Пармезан",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Јогурт",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кротони",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Лимон",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "380 kcal",
      "protein": "32g",
      "carbs": "47g",
      "fats": "10g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Цезар Салата со Грил Пилешко",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Цезар Салата со Грил Пилешко",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T13:23:29.441Z"
  },
  {
    "id": "predefined-34",
    "recipe_title": "Протеински Палачинки од Овес и Банана",
    "short_description": "Брзи и здрави палачинки без брашно и шеќер, направени од овесни снегулки, банана и јајце.",
    "detected_ingredients": [
      "Зрела банана",
      "Овесни снегулки",
      "Јајце",
      "Млеко"
    ],
    "additional_ingredients": [
      "Цимет",
      "Мед"
    ],
    "prep_time": "5 мин",
    "cook_time": "8 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~310 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Зрела банана и Овесни снегулки) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 8 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Изблендирајте ги сите состојки во блендер за 30 секунди за мазно тесто.",
    "detailed_ingredients": [
      {
        "item": "Зрела банана",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Овесни снегулки",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Јајце",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Млеко",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Цимет",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Мед",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "310 kcal",
      "protein": "25g",
      "carbs": "52g",
      "fats": "12g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Протеински Палачинки од Овес и Банана",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Протеински Палачинки од Овес и Банана",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1499028344343-cd173efc68a9?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T12:23:29.441Z"
  },
  {
    "id": "predefined-35",
    "recipe_title": "Тофу Скилет со Брокула и Сусам",
    "short_description": "Веганско јадење полно со растителни протеини: златно тофу со свежа брокула и соја сос.",
    "detected_ingredients": [
      "Тофу",
      "Брокула",
      "Морков",
      "Сусам"
    ],
    "additional_ingredients": [
      "Соја сос",
      "Сусамово масло",
      "Ѓумбир"
    ],
    "prep_time": "10 мин",
    "cook_time": "12 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~290 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Тофу и Брокула) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 12 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Исцедете ја добро течноста од тофуто со салфетка пред пржење за екстра крцкавост.",
    "detailed_ingredients": [
      {
        "item": "Тофу",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Брокула",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Морков",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Сусам",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сусамово масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Ѓумбир",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "290 kcal",
      "protein": "20g",
      "carbs": "44g",
      "fats": "13g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Тофу Скилет со Брокула и Сусам",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Тофу Скилет со Брокула и Сусам",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T11:23:29.441Z"
  },
  {
    "id": "predefined-36",
    "recipe_title": "Ницоис Салата со Туна и Варени Јајца",
    "short_description": "Француска класична салата со парчиња туна, варени јајца, компир и маслинки.",
    "detected_ingredients": [
      "Конзерва туна",
      "Јајца",
      "Млад компир",
      "Маслинки",
      "Зелена салата"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Лимон",
      "Сол"
    ],
    "prep_time": "10 мин",
    "cook_time": "10 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~350 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Конзерва туна и Јајца) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Варете ги јајцата точно 7 минути за кремаста жолчка.",
    "detailed_ingredients": [
      {
        "item": "Конзерва туна",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Јајца",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Млад компир",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслинки",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Зелена салата",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Лимон",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "350 kcal",
      "protein": "22g",
      "carbs": "40g",
      "fats": "20g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Ницоис Салата со Туна и Варени Јајца",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Ницоис Салата со Туна и Варени Јајца",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T10:23:29.441Z"
  },
  {
    "id": "predefined-37",
    "recipe_title": "Ќофтиња од Мисиркино Месо со Спанаќ",
    "short_description": "Лесни и сочни печени ќофтиња од мисиркино месо збогатени со свеж спанаќ и лук.",
    "detected_ingredients": [
      "Мисиркино мелено месо",
      "Свеж спанаќ",
      "Јајце",
      "Лук"
    ],
    "additional_ingredients": [
      "Овесни снегулки",
      "Сол",
      "Бибер"
    ],
    "prep_time": "10 мин",
    "cook_time": "20 мин",
    "difficulty": "Лесно",
    "servings": "3 лица",
    "calories": "~320 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Мисиркино мелено месо и Свеж спанаќ) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 20 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Печете ги во рерна на хартија за печење без додадено масло.",
    "detailed_ingredients": [
      {
        "item": "Мисиркино мелено месо",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Свеж спанаќ",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Јајце",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Овесни снегулки",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Бибер",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "320 kcal",
      "protein": "17g",
      "carbs": "37g",
      "fats": "10g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Ќофтиња од Мисиркино Месо со Спанаќ",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Ќофтиња од Мисиркино Месо со Спанаќ",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T09:23:29.441Z"
  },
  {
    "id": "predefined-38",
    "recipe_title": "Печен Карфиол Стек со Тахини Сос",
    "short_description": "Дебели кришки карфиол запечени со ким и куркума, прелиени со кремаст тахини сос.",
    "detected_ingredients": [
      "Карфиол",
      "Тахини паста",
      "Лимон",
      "Магдонос"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Куркума",
      "Сол"
    ],
    "prep_time": "5 мин",
    "cook_time": "20 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~210 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Карфиол и Тахини паста) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 20 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Печете на 200°C додека рабовите не добијат темна златна боја.",
    "detailed_ingredients": [
      {
        "item": "Карфиол",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Тахини паста",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Лимон",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Магдонос",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Куркума",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "210 kcal",
      "protein": "30g",
      "carbs": "40g",
      "fats": "22g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Печен Карфиол Стек со Тахини Сос",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Печен Карфиол Стек со Тахини Сос",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T08:23:29.441Z"
  },
  {
    "id": "predefined-39",
    "recipe_title": "Поке Боул со Свеж Лосос и Едамаме",
    "short_description": "Хавајски хранлив боул со мариниран лосос, ориз, авокадо, краставица и сусам.",
    "detected_ingredients": [
      "Свеж лосос",
      "Ориз",
      "Авокадо",
      "Краставица",
      "Едамаме"
    ],
    "additional_ingredients": [
      "Соја сос",
      "Сусамово масло"
    ],
    "prep_time": "15 мин",
    "cook_time": "0 мин",
    "difficulty": "Лесно",
    "servings": "1 лице",
    "calories": "~440 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Свеж лосос и Ориз) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 0 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Исечете го лососот на еднакви коцки и маринирајте го 10 минути во соја сос.",
    "detailed_ingredients": [
      {
        "item": "Свеж лосос",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Ориз",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Авокадо",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Краставица",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Едамаме",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сусамово масло",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "440 kcal",
      "protein": "16g",
      "carbs": "33g",
      "fats": "17g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Поке Боул со Свеж Лосос и Едамаме",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Поке Боул со Свеж Лосос и Едамаме",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T07:23:29.441Z"
  },
  {
    "id": "predefined-40",
    "recipe_title": "Густа Леќа Чорба со Моркови и Ѓумбир",
    "short_description": "Топла и заситувачка чорба од црвена леќа, рендан ѓумбир и моркови со сок од лимон.",
    "detected_ingredients": [
      "Црвена леќа",
      "Моркови",
      "Свеж ѓумбир",
      "Кромид"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Ким",
      "Сол"
    ],
    "prep_time": "10 мин",
    "cook_time": "25 мин",
    "difficulty": "Лесно",
    "servings": "3 лица",
    "calories": "~280 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Црвена леќа и Моркови) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 25 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Црвената леќа се вари за само 20 минути без претходно киснење.",
    "detailed_ingredients": [
      {
        "item": "Црвена леќа",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Моркови",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Свеж ѓумбир",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кромид",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Ким",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "280 kcal",
      "protein": "33g",
      "carbs": "59g",
      "fats": "13g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Густа Леќа Чорба со Моркови и Ѓумбир",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Густа Леќа Чорба со Моркови и Ѓумбир",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T06:23:29.441Z"
  },
  {
    "id": "predefined-41",
    "recipe_title": "Пад Тај со Свежи Ракчиња и Кикирики",
    "short_description": "Тајландски оризови нудли пржени во вок со ракчиња, јајце, тофу и крцкави кикирики.",
    "detected_ingredients": [
      "Оризови нудли",
      "Ракчиња",
      "Јајце",
      "Млад кромид",
      "Печени кикирики"
    ],
    "additional_ingredients": [
      "Соја сос",
      "Лимон",
      "Масло"
    ],
    "prep_time": "10 мин",
    "cook_time": "10 мин",
    "difficulty": "Средно",
    "servings": "2 лица",
    "calories": "~470 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Оризови нудли и Ракчиња) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Пржете на најсилен оган во вок тава постојано мешајќи.",
    "detailed_ingredients": [
      {
        "item": "Оризови нудли",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Ракчиња",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Јајце",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Млад кромид",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Печени кикирики",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Лимон",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Масло",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "470 kcal",
      "protein": "18g",
      "carbs": "31g",
      "fats": "24g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Пад Тај со Свежи Ракчиња и Кикирики",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Пад Тај со Свежи Ракчиња и Кикирики",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T05:23:29.441Z"
  },
  {
    "id": "predefined-42",
    "recipe_title": "Пилешко во Кари Сос со Басмати Ориз",
    "short_description": "Сочно пилешко филе крчкано во ароматичен жолт кари сос со кокосово млеко и ориз.",
    "detected_ingredients": [
      "Пилешко филе",
      "Кокосово млеко",
      "Басмати ориз",
      "Кромид"
    ],
    "additional_ingredients": [
      "Кари во прав",
      "Масло",
      "Сол"
    ],
    "prep_time": "10 мин",
    "cook_time": "20 мин",
    "difficulty": "Лесно",
    "servings": "3 лица",
    "calories": "~490 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Пилешко филе и Кокосово млеко) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 20 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Пропржете го кари прашокот во масло 30 секунди за да се ослободат етеричните масла.",
    "detailed_ingredients": [
      {
        "item": "Пилешко филе",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Кокосово млеко",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Басмати ориз",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кромид",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кари во прав",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "490 kcal",
      "protein": "30g",
      "carbs": "37g",
      "fats": "19g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Пилешко во Кари Сос со Басмати Ориз",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Пилешко во Кари Сос со Басмати Ориз",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T04:23:29.441Z"
  },
  {
    "id": "predefined-43",
    "recipe_title": "Крцкав Пржен Ориз со Јајце и Зеленчук",
    "short_description": "Идеален zero-waste рецепт: вчерашен сварен ориз испржен со јајца, грашок и соја сос.",
    "detected_ingredients": [
      "Варен ориз",
      "Јајца",
      "Замрзнат грашок",
      "Млад кромид"
    ],
    "additional_ingredients": [
      "Соја сос",
      "Масло",
      "Бибер"
    ],
    "prep_time": "5 мин",
    "cook_time": "8 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~340 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Варен ориз и Јајца) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 8 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Користете ладен ориз од фрижидер за зрната да останат одвоени и крцкави.",
    "detailed_ingredients": [
      {
        "item": "Варен ориз",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Јајца",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Замрзнат грашок",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Млад кромид",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Бибер",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "340 kcal",
      "protein": "28g",
      "carbs": "32g",
      "fats": "11g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Крцкав Пржен Ориз со Јајце и Зеленчук",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Крцкав Пржен Ориз со Јајце и Зеленчук",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T03:23:29.441Z"
  },
  {
    "id": "predefined-44",
    "recipe_title": "Рамен Боул со Меко Јајце и Печурки",
    "short_description": "Јапонски рамен нудли во богата супа со маринирано ровко јајце, печурки и сусам.",
    "detected_ingredients": [
      "Рамен нудли",
      "Јајце",
      "Шампињони",
      "Млад кромид"
    ],
    "additional_ingredients": [
      "Соја сос",
      "Бујон",
      "Сусамово масло"
    ],
    "prep_time": "10 мин",
    "cook_time": "15 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~410 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Рамен нудли и Јајце) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 15 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Варете го јајцето точно 6 минути и веднаш ставете го во ледена вода.",
    "detailed_ingredients": [
      {
        "item": "Рамен нудли",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Јајце",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Шампињони",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Млад кромид",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Бујон",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сусамово масло",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "410 kcal",
      "protein": "25g",
      "carbs": "30g",
      "fats": "18g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Рамен Боул со Меко Јајце и Печурки",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Рамен Боул со Меко Јајце и Печурки",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T02:23:29.441Z"
  },
  {
    "id": "predefined-45",
    "recipe_title": "Теријаки Лосос со Задушен Грашок",
    "short_description": "Глазирано парче лосос во слатко-солен теријаки сос послужено со свеж грашок.",
    "detected_ingredients": [
      "Лосос",
      "Грашок",
      "Сусам",
      "Лук"
    ],
    "additional_ingredients": [
      "Соја сос",
      "Мед",
      "Масло"
    ],
    "prep_time": "5 мин",
    "cook_time": "10 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~430 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Лосос и Грашок) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Преливајте го лососот со сосот во тавата додека се згусне во сјајна глазура.",
    "detailed_ingredients": [
      {
        "item": "Лосос",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Грашок",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Сусам",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Мед",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Масло",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "430 kcal",
      "protein": "18g",
      "carbs": "32g",
      "fats": "13g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Теријаки Лосос со Задушен Грашок",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Теријаки Лосос со Задушен Грашок",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1484723091739-00a69a997ef2?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T01:23:29.441Z"
  },
  {
    "id": "predefined-46",
    "recipe_title": "Стир-Фрај Говедско Месо со Брокула",
    "short_description": "Тенки ленти јунешко месо брзо испржени со цветови свежа брокула, лук и ѓумбир.",
    "detected_ingredients": [
      "Јунешко филе",
      "Брокула",
      "Свеж ѓумбир",
      "Лук"
    ],
    "additional_ingredients": [
      "Соја сос",
      "Масло",
      "Пченкарен скроб"
    ],
    "prep_time": "10 мин",
    "cook_time": "10 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~390 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Јунешко филе и Брокула) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Сечете го месото напречно на влакната за да остане максимално меко.",
    "detailed_ingredients": [
      {
        "item": "Јунешко филе",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Брокула",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Свеж ѓумбир",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Пченкарен скроб",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "390 kcal",
      "protein": "30g",
      "carbs": "53g",
      "fats": "10g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Стир-Фрај Говедско Месо со Брокула",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Стир-Фрај Говедско Месо со Брокула",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-29T00:23:29.441Z"
  },
  {
    "id": "predefined-47",
    "recipe_title": "Тофу во Црвено Кари со Зеленчук",
    "short_description": "Тајландски ручек со крцкаво тофу, пиперка и тиквички во црвен кари сос.",
    "detected_ingredients": [
      "Тофу",
      "Тиквичка",
      "Црвена пиперка",
      "Кокосово млеко"
    ],
    "additional_ingredients": [
      "Црвена кари паста",
      "Масло",
      "Сол"
    ],
    "prep_time": "10 мин",
    "cook_time": "15 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~320 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Тофу и Тиквичка) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 15 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Оставете го тофуто да впие од сосот неколку минути пред послужување.",
    "detailed_ingredients": [
      {
        "item": "Тофу",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Тиквичка",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Црвена пиперка",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кокосово млеко",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Црвена кари паста",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "320 kcal",
      "protein": "30g",
      "carbs": "33g",
      "fats": "14g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Тофу во Црвено Кари со Зеленчук",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Тофу во Црвено Кари со Зеленчук",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T23:23:29.441Z"
  },
  {
    "id": "predefined-48",
    "recipe_title": "Јакисоба Нудли со Зелка и Морков",
    "short_description": "Брзи вок нудли со тенко сечкана зелка, моркови и богат јакисоба сос.",
    "detected_ingredients": [
      "Нудли",
      "Свежа зелка",
      "Морков",
      "Млад кромид"
    ],
    "additional_ingredients": [
      "Вустершир сос",
      "Соја сос",
      "Масло"
    ],
    "prep_time": "5 мин",
    "cook_time": "10 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~350 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Нудли и Свежа зелка) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Зелката треба да остане малку крцкава при брзото пржење.",
    "detailed_ingredients": [
      {
        "item": "Нудли",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Свежа зелка",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Морков",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Млад кромид",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Вустершир сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Масло",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "350 kcal",
      "protein": "17g",
      "carbs": "32g",
      "fats": "17g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Јакисоба Нудли со Зелка и Морков",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Јакисоба Нудли со Зелка и Морков",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T22:23:29.441Z"
  },
  {
    "id": "predefined-49",
    "recipe_title": "Корејски Бибимбап со Јајце на Око",
    "short_description": "Шарен корејски боул со ориз, сотиран спанаќ, моркови, печурки и пржено јајце.",
    "detected_ingredients": [
      "Ориз",
      "Јајце",
      "Спанаќ",
      "Морков",
      "Печурки"
    ],
    "additional_ingredients": [
      "Сусамово масло",
      "Соја сос",
      "Чили"
    ],
    "prep_time": "15 мин",
    "cook_time": "10 мин",
    "difficulty": "Средно",
    "servings": "1 лице",
    "calories": "~460 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Ориз и Јајце) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Измешајте ги сите состојки заедно со течната жолчка од јајцето пред јадење.",
    "detailed_ingredients": [
      {
        "item": "Ориз",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Јајце",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Спанаќ",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Морков",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Печурки",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Сусамово масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Чили",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "460 kcal",
      "protein": "26g",
      "carbs": "32g",
      "fats": "10g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Корејски Бибимбап со Јајце на Око",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Корејски Бибимбап со Јајце на Око",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T21:23:29.441Z"
  },
  {
    "id": "predefined-50",
    "recipe_title": "Мисо Супа со Вакаме Алги и Тофу",
    "short_description": "Традиционална јапонска супа за детокс и енергија со мисо паста, тофу и млад кромид.",
    "detected_ingredients": [
      "Мисо паста",
      "Тофу",
      "Млад кромид"
    ],
    "additional_ingredients": [
      "Вода",
      "Сусамово масло"
    ],
    "prep_time": "3 мин",
    "cook_time": "5 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~120 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Мисо паста и Тофу) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 5 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Не дозволувајте мисо супата да зоврие силно за да ги зачувате корисните пробиотици.",
    "detailed_ingredients": [
      {
        "item": "Мисо паста",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Тофу",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Млад кромид",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Вода",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сусамово масло",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "120 kcal",
      "protein": "21g",
      "carbs": "34g",
      "fats": "10g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Мисо Супа со Вакаме Алги и Тофу",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Мисо Супа со Вакаме Алги и Тофу",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T20:23:29.441Z"
  },
  {
    "id": "predefined-51",
    "recipe_title": "Крцкава Кесадила со Пилешко и Сирење",
    "short_description": "Тортиља полнета со парчиња печено пилешко, пченка и растопен кашкавал запечена на сува тава.",
    "detected_ingredients": [
      "Тортиљи",
      "Пилешко филе",
      "Кашкавал",
      "Пченка од конзерва"
    ],
    "additional_ingredients": [
      "Путер",
      "Оригано"
    ],
    "prep_time": "5 мин",
    "cook_time": "6 мин",
    "difficulty": "Лесно",
    "servings": "1 лице",
    "calories": "~410 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Тортиљи и Пилешко филе) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 6 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Притиснете ја тортиљата со чинија додека се пече во тавата за рамномерен крцкав слој.",
    "detailed_ingredients": [
      {
        "item": "Тортиљи",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Пилешко филе",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Кашкавал",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Пченка од конзерва",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Путер",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Оригано",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "410 kcal",
      "protein": "25g",
      "carbs": "40g",
      "fats": "23g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Крцкава Кесадила со Пилешко и Сирење",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Крцкава Кесадила со Пилешко и Сирење",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T19:23:29.441Z"
  },
  {
    "id": "predefined-52",
    "recipe_title": "Кремаста Шакшука со Јајца и Фета",
    "short_description": "Блискоисточен појадок од јајца поширани во сочен сос од домати, пиперки и зачини со фета.",
    "detected_ingredients": [
      "Јајца",
      "Зрели домати",
      "Пиперки",
      "Фета сирење"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Ким",
      "Сол"
    ],
    "prep_time": "5 мин",
    "cook_time": "12 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~340 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Јајца и Зрели домати) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 12 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Направете мали дупчиња во доматниот сос и спуштете ги јајцата внатре едно по едно.",
    "detailed_ingredients": [
      {
        "item": "Јајца",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Зрели домати",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Пиперки",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Фета сирење",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Ким",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "340 kcal",
      "protein": "26g",
      "carbs": "55g",
      "fats": "16g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Кремаста Шакшука со Јајца и Фета",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Кремаста Шакшука со Јајца и Фета",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T18:23:29.441Z"
  },
  {
    "id": "predefined-53",
    "recipe_title": "Тост со Авокадо и Поширано Јајце",
    "short_description": "Препечен леб од цело зрно со пасирано авокадо, лимонов сок, меко поширано јајце и чили.",
    "detected_ingredients": [
      "Интегрален леб",
      "Авокадо",
      "Јајце",
      "Лимон"
    ],
    "additional_ingredients": [
      "Сол",
      "Чили снегулки"
    ],
    "prep_time": "5 мин",
    "cook_time": "5 мин",
    "difficulty": "Лесно",
    "servings": "1 лице",
    "calories": "~290 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Интегрален леб и Авокадо) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 5 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Додајте лажица оцет во зовриената вода за поширање на јајцето.",
    "detailed_ingredients": [
      {
        "item": "Интегрален леб",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Авокадо",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Јајце",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лимон",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Чили снегулки",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "290 kcal",
      "protein": "29g",
      "carbs": "37g",
      "fats": "12g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Тост со Авокадо и Поширано Јајце",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Тост со Авокадо и Поширано Јајце",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T17:23:29.441Z"
  },
  {
    "id": "predefined-54",
    "recipe_title": "Француски Сендвич Croque Monsieur",
    "short_description": "Париски топол сендвич со шунка, кашкавал и бешамел запечен во рерна до златно-кафеава боја.",
    "detected_ingredients": [
      "Тост леб",
      "Шунка",
      "Кашкавал",
      "Млеко"
    ],
    "additional_ingredients": [
      "Путер",
      "Брашно",
      "Мускатно оревче"
    ],
    "prep_time": "5 мин",
    "cook_time": "8 мин",
    "difficulty": "Лесно",
    "servings": "1 лице",
    "calories": "~460 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Тост леб и Шунка) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 8 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Ставете јајце на око одозгора за да го претворите во Croque Madame!",
    "detailed_ingredients": [
      {
        "item": "Тост леб",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Шунка",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Кашкавал",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Млеко",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Путер",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Брашно",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Мускатно оревче",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "460 kcal",
      "protein": "27g",
      "carbs": "36g",
      "fats": "13g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Француски Сендвич Croque Monsieur",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Француски Сендвич Croque Monsieur",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1499028344343-cd173efc68a9?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T16:23:29.441Z"
  },
  {
    "id": "predefined-55",
    "recipe_title": "Такоси со Крцкава Риба и Зелка",
    "short_description": "Мали тортиљи полнети со печена бела риба, хрупкава салата од зелка и лимета.",
    "detected_ingredients": [
      "Филе од бела риба",
      "Тортиљи",
      "Зелка",
      "Лимета"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Мајонез",
      "Сол"
    ],
    "prep_time": "10 мин",
    "cook_time": "8 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~360 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Филе од бела риба и Тортиљи) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 8 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Зачинете ја рибата со пушена пиперка за мексиканска арома.",
    "detailed_ingredients": [
      {
        "item": "Филе од бела риба",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Тортиљи",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Зелка",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лимета",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Мајонез",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "360 kcal",
      "protein": "28g",
      "carbs": "55g",
      "fats": "12g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Такоси со Крцкава Риба и Зелка",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Такоси со Крцкава Риба и Зелка",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T15:23:29.441Z"
  },
  {
    "id": "predefined-56",
    "recipe_title": "Гриловано Сирење во Путер (Grilled Cheese)",
    "short_description": "Крцкави парчиња леб намачкани со путер однадвор и полни со растеглив стопен кашкавал одвнатре.",
    "detected_ingredients": [
      "Леб",
      "Кашкавал / Чедар"
    ],
    "additional_ingredients": [
      "Путер"
    ],
    "prep_time": "3 мин",
    "cook_time": "5 мин",
    "difficulty": "Лесно",
    "servings": "1 лице",
    "calories": "~380 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Леб и Кашкавал / Чедар) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 5 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Печете на умерена температура за да се стопи кашкавалот пред лебот да прегори.",
    "detailed_ingredients": [
      {
        "item": "Леб",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Кашкавал / Чедар",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Путер",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "380 kcal",
      "protein": "23g",
      "carbs": "54g",
      "fats": "10g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Гриловано Сирење во Путер (Grilled Cheese)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Гриловано Сирење во Путер (Grilled Cheese)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T14:23:29.441Z"
  },
  {
    "id": "predefined-57",
    "recipe_title": "Домашен Врап со Фалафел и Хумус",
    "short_description": "Тортиља со крцкав фалафел, домашен хумус, краставица и листови нане.",
    "detected_ingredients": [
      "Тортиља",
      "Леблебија",
      "Краставица",
      "Домати",
      "Тахини"
    ],
    "additional_ingredients": [
      "Лук",
      "Ким",
      "Масло"
    ],
    "prep_time": "10 мин",
    "cook_time": "8 мин",
    "difficulty": "Лесно",
    "servings": "1 лице",
    "calories": "~390 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Тортиља и Леблебија) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 8 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Загрејте ја тортиљата пред виткање за да биде поеластична и да не пука.",
    "detailed_ingredients": [
      {
        "item": "Тортиља",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Леблебија",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Краставица",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Домати",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Тахини",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Ким",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Масло",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "390 kcal",
      "protein": "28g",
      "carbs": "28g",
      "fats": "11g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Домашен Врап со Фалафел и Хумус",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Домашен Врап со Фалафел и Хумус",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T13:23:29.441Z"
  },
  {
    "id": "predefined-58",
    "recipe_title": "Пилешки Фахити со Шарени Пиперки",
    "short_description": "Брзи ленти пилешко со црвени и жолти пиперки и кромид сервирани со топли тортиљи.",
    "detected_ingredients": [
      "Пилешки гради",
      "Црвена пиперка",
      "Жолта пиперка",
      "Кромид",
      "Тортиљи"
    ],
    "additional_ingredients": [
      "Масло",
      "Оригано",
      "Сол"
    ],
    "prep_time": "10 мин",
    "cook_time": "10 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~420 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Пилешки гради и Црвена пиперка) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Сечете го зеленчукот на долги ленти со иста дебелина како месото.",
    "detailed_ingredients": [
      {
        "item": "Пилешки гради",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Црвена пиперка",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Жолта пиперка",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кромид",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Тортиљи",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Оригано",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "420 kcal",
      "protein": "22g",
      "carbs": "40g",
      "fats": "20g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Пилешки Фахити со Шарени Пиперки",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Пилешки Фахити со Шарени Пиперки",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T12:23:29.441Z"
  },
  {
    "id": "predefined-59",
    "recipe_title": "Панини со Прошуто, Моцарела и Рукола",
    "short_description": "Италијански топол сендвич со тенко сечено прошуто, растопена моцарела и свежа рукола.",
    "detected_ingredients": [
      "Багет / Чиабата",
      "Прошуто",
      "Моцарела",
      "Рукола"
    ],
    "additional_ingredients": [
      "Маслиново масло"
    ],
    "prep_time": "4 мин",
    "cook_time": "5 мин",
    "difficulty": "Лесно",
    "servings": "1 лице",
    "calories": "~370 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Багет / Чиабата и Прошуто) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 5 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Додајте ја руколата откако ќе го извадите панинито од тостерот за да остане свежа.",
    "detailed_ingredients": [
      {
        "item": "Багет / Чиабата",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Прошуто",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Моцарела",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Рукола",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "370 kcal",
      "protein": "21g",
      "carbs": "42g",
      "fats": "19g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Панини со Прошуто, Моцарела и Рукола",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Панини со Прошуто, Моцарела и Рукола",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T11:23:29.441Z"
  },
  {
    "id": "predefined-60",
    "recipe_title": "Бафало Карфиол Залаци со Тартар Сос",
    "short_description": "Крцкави печени залаци од карфиол прелиени со пикантен сос и сервирани со ладен тартар сос.",
    "detected_ingredients": [
      "Карфиол",
      "Јогурт",
      "Лук"
    ],
    "additional_ingredients": [
      "Луто чили",
      "Путер",
      "Мајонез"
    ],
    "prep_time": "10 мин",
    "cook_time": "15 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~220 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Карфиол и Јогурт) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 15 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Здрава и крцкава вегетаријанска алтернатива на пилешките крилца!",
    "detailed_ingredients": [
      {
        "item": "Карфиол",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Јогурт",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Луто чили",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Путер",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Мајонез",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "220 kcal",
      "protein": "33g",
      "carbs": "44g",
      "fats": "14g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Бафало Карфиол Залаци со Тартар Сос",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Бафало Карфиол Залаци со Тартар Сос",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T10:23:29.441Z"
  },
  {
    "id": "predefined-61",
    "recipe_title": "Тосканска Панцанела со Стар Леб и Домати",
    "short_description": "Генијална zero-waste салата: сув леб кој ги впива слатките сокови од зрели домати и босилек.",
    "detected_ingredients": [
      "Стар леб",
      "Зрели домати",
      "Краставица",
      "Црвен кромид",
      "Босилек"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Вински оцет",
      "Сол"
    ],
    "prep_time": "10 мин",
    "cook_time": "0 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~260 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Стар леб и Зрели домати) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 0 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Оставете ја салатата да отстои 15 минути пред послужување за лебот да омекне.",
    "detailed_ingredients": [
      {
        "item": "Стар леб",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Зрели домати",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Краставица",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Црвен кромид",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Босилек",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Вински оцет",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "260 kcal",
      "protein": "15g",
      "carbs": "51g",
      "fats": "24g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Тосканска Панцанела со Стар Леб и Домати",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Тосканска Панцанела со Стар Леб и Домати",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T09:23:29.441Z"
  },
  {
    "id": "predefined-62",
    "recipe_title": "Аранчини од Преостанат Ориз со Моцарела",
    "short_description": "Златни пржени топчиња од ризото полнети со коцка растопена моцарела на средина.",
    "detected_ingredients": [
      "Сварен ориз",
      "Моцарела",
      "Јајце",
      "Лебни трошки"
    ],
    "additional_ingredients": [
      "Масло за пржење",
      "Сол",
      "Бибер"
    ],
    "prep_time": "15 мин",
    "cook_time": "10 мин",
    "difficulty": "Лесно",
    "servings": "3 лица",
    "calories": "~380 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Сварен ориз и Моцарела) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Навлажнете ги рацете со вода додека ги формирате топчињата за оризот да не се лепи.",
    "detailed_ingredients": [
      {
        "item": "Сварен ориз",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Моцарела",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Јајце",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лебни трошки",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Масло за пржење",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Бибер",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "380 kcal",
      "protein": "22g",
      "carbs": "49g",
      "fats": "21g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Аранчини од Преостанат Ориз со Моцарела",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Аранчини од Преостанат Ориз со Моцарела",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T08:23:29.441Z"
  },
  {
    "id": "predefined-63",
    "recipe_title": "Богата Минестроне Супа од Зеленчук",
    "short_description": "Италијанска домашна супа со сите зеленчуци што ви останале во фрижидерот и ситна паста.",
    "detected_ingredients": [
      "Морков",
      "Тиквичка",
      "Грашок",
      "Домати",
      "Ситна паста"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Сол",
      "Пармезан"
    ],
    "prep_time": "15 мин",
    "cook_time": "25 мин",
    "difficulty": "Лесно",
    "servings": "4 лица",
    "calories": "~230 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Морков и Тиквичка) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 25 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Фрлете ја кората од пармезан во супата додека врие за длабок умами вкус.",
    "detailed_ingredients": [
      {
        "item": "Морков",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Тиквичка",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Грашок",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Домати",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Ситна паста",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Пармезан",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "230 kcal",
      "protein": "27g",
      "carbs": "41g",
      "fats": "16g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Богата Минестроне Супа од Зеленчук",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Богата Минестроне Супа од Зеленчук",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T07:23:29.441Z"
  },
  {
    "id": "predefined-64",
    "recipe_title": "Француска Кромид Супа со Гурмански Кротон",
    "short_description": "Бавно карамелизиран сладок кромид во говедски бујон запечен со леб и швајцарско сирење.",
    "detected_ingredients": [
      "Кромид",
      "Леб",
      "Кашкавал",
      "Путер"
    ],
    "additional_ingredients": [
      "Бујон",
      "Мајчина душица",
      "Сол"
    ],
    "prep_time": "15 мин",
    "cook_time": "35 мин",
    "difficulty": "Средно",
    "servings": "2 лица",
    "calories": "~290 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Кромид и Леб) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 35 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Карамелизирајте го кромидот најмалку 25 минути на тивок оган за природна сладост.",
    "detailed_ingredients": [
      {
        "item": "Кромид",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Леб",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Кашкавал",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Путер",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Бујон",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Мајчина душица",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "290 kcal",
      "protein": "27g",
      "carbs": "50g",
      "fats": "13g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Француска Кромид Супа со Гурмански Кротон",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Француска Кромид Супа со Гурмански Кротон",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T06:23:29.441Z"
  },
  {
    "id": "predefined-65",
    "recipe_title": "Кремаста Супа од Печена Тиква",
    "short_description": "Кадифена есенска супа од печена тиква, малку павлака и печени крцкави семки.",
    "detected_ingredients": [
      "Мускатна тиква",
      "Кромид",
      "Семки од тиква",
      "Павлака"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Ѓумбир",
      "Сол"
    ],
    "prep_time": "10 мин",
    "cook_time": "20 мин",
    "difficulty": "Лесно",
    "servings": "3 лица",
    "calories": "~210 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Мускатна тиква и Кромид) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 20 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Испечете ја тиквата во рерна со лук пред блендирање за подлабока арома.",
    "detailed_ingredients": [
      {
        "item": "Мускатна тиква",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Кромид",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Семки од тиква",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Павлака",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Ѓумбир",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "210 kcal",
      "protein": "23g",
      "carbs": "45g",
      "fats": "22g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Кремаста Супа од Печена Тиква",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Кремаста Супа од Печена Тиква",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1484723091739-00a69a997ef2?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T05:23:29.441Z"
  },
  {
    "id": "predefined-66",
    "recipe_title": "Запечен Зеленчуков Гратен со Сирење",
    "short_description": "Шарени тенки тркалца од компири, тиквички и моркови запечени со јајца и сирење.",
    "detected_ingredients": [
      "Компири",
      "Тиквички",
      "Моркови",
      "Јајца",
      "Кашкавал"
    ],
    "additional_ingredients": [
      "Млеко",
      "Масло",
      "Сол"
    ],
    "prep_time": "15 мин",
    "cook_time": "25 мин",
    "difficulty": "Лесно",
    "servings": "3 лица",
    "calories": "~340 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Компири и Тиквички) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 25 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Наредете го зеленчукот исправено во кружен плех за фасцинантен ресторански изглед.",
    "detailed_ingredients": [
      {
        "item": "Компири",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Тиквички",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Моркови",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Јајца",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кашкавал",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Млеко",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "340 kcal",
      "protein": "31g",
      "carbs": "44g",
      "fats": "11g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Запечен Зеленчуков Гратен со Сирење",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Запечен Зеленчуков Гратен со Сирење",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T04:23:29.441Z"
  },
  {
    "id": "predefined-67",
    "recipe_title": "Брз Чоколаден Лава Колач со Течно Срце",
    "short_description": "Неодолив десерт од темно чоколадо, путер и јајца со топло течно чоколадно срце.",
    "detected_ingredients": [
      "Темно чоколадо",
      "Путер",
      "Јајца",
      "Брашно"
    ],
    "additional_ingredients": [
      "Шеќер",
      "Ванила"
    ],
    "prep_time": "5 мин",
    "cook_time": "10 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~380 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Темно чоколадо и Путер) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Печете точно 9-10 минути на 200°C за средината да остане целосно течна.",
    "detailed_ingredients": [
      {
        "item": "Темно чоколадо",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Путер",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Јајца",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Брашно",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Шеќер",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Ванила",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "380 kcal",
      "protein": "23g",
      "carbs": "55g",
      "fats": "22g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Брз Чоколаден Лава Колач со Течно Срце",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Брз Чоколаден Лава Колач со Течно Срце",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T03:23:29.441Z"
  },
  {
    "id": "predefined-68",
    "recipe_title": "Сочен Банана Леб со Темно Чоколадо",
    "short_description": "Најдобар начин да ги искористите преозреаните црни банани: сочен мирисен колач со цимет.",
    "detected_ingredients": [
      "Презреани банани",
      "Брашно",
      "Јајце",
      "Путер"
    ],
    "additional_ingredients": [
      "Шеќер",
      "Цимет",
      "Прашок за печиво"
    ],
    "prep_time": "10 мин",
    "cook_time": "35 мин",
    "difficulty": "Лесно",
    "servings": "4 лица",
    "calories": "~280 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Презреани банани и Брашно) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 35 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Колку се потемни бананите, толку лебот ќе биде посладок и посочен.",
    "detailed_ingredients": [
      {
        "item": "Презреани банани",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Брашно",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Јајце",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Путер",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Шеќер",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Цимет",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Прашок за печиво",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "280 kcal",
      "protein": "32g",
      "carbs": "45g",
      "fats": "12g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Сочен Банана Леб со Темно Чоколадо",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Сочен Банана Леб со Темно Чоколадо",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T02:23:29.441Z"
  },
  {
    "id": "predefined-69",
    "recipe_title": "Класична Шпагети Карбонара со Панчета (Варијанта 2)",
    "short_description": "Кремаста италијанска класика со жолчки, пекорино сирење и крцкава панчета без павлака.",
    "detected_ingredients": [
      "Шпагети",
      "Панчета / Сланина",
      "Јајца",
      "Пармезан"
    ],
    "additional_ingredients": [
      "Црн бибер",
      "Сол"
    ],
    "prep_time": "10 мин",
    "cook_time": "12 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~520 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Шпагети и Панчета / Сланина) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 12 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Тргнете ја тавата од оган пред да ги додадете јајцата за да не добиете кајгана.",
    "detailed_ingredients": [
      {
        "item": "Шпагети",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Панчета / Сланина",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Јајца",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Пармезан",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Црн бибер",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "520 kcal",
      "protein": "16g",
      "carbs": "52g",
      "fats": "19g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Класична Шпагети Карбонара со Панчета (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Класична Шпагети Карбонара со Панчета (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T01:23:29.441Z"
  },
  {
    "id": "predefined-70",
    "recipe_title": "Кремасто Ризото со Шумски Печурки (Варијанта 2)",
    "short_description": "Арборио ориз сварен во зеленчуков бујон со печурки, путер и пармезан.",
    "detected_ingredients": [
      "Арборио ориз",
      "Шампињони / Печурки",
      "Путер",
      "Пармезан",
      "Лук"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Сол",
      "Бибер"
    ],
    "prep_time": "10 мин",
    "cook_time": "20 мин",
    "difficulty": "Средно",
    "servings": "2 лица",
    "calories": "~410 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Арборио ориз и Шампињони / Печурки) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 20 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Додавајте го топлиот бујон лажица по лажица постојано мешајќи.",
    "detailed_ingredients": [
      {
        "item": "Арборио ориз",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Шампињони / Печурки",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Путер",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Пармезан",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Бибер",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "410 kcal",
      "protein": "31g",
      "carbs": "30g",
      "fats": "12g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Кремасто Ризото со Шумски Печурки (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Кремасто Ризото со Шумски Печурки (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-28T00:23:29.441Z"
  },
  {
    "id": "predefined-71",
    "recipe_title": "Капрезе Њоки со Моцарела и Босилек (Варијанта 2)",
    "short_description": "Брзи запечени компирови њоки во доматен сос со растопени топчиња свежа моцарела.",
    "detected_ingredients": [
      "Њоки",
      "Чери домати",
      "Свежа моцарела",
      "Свеж босилек"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Сол"
    ],
    "prep_time": "5 мин",
    "cook_time": "10 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~380 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Њоки и Чери домати) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Ставете ги под горниот грејач во рерна 3 минути за моцарелата да фати кафеави точки.",
    "detailed_ingredients": [
      {
        "item": "Њоки",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Чери домати",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Свежа моцарела",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Свеж босилек",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "380 kcal",
      "protein": "28g",
      "carbs": "59g",
      "fats": "13g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Капрезе Њоки со Моцарела и Босилек (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Капрезе Њоки со Моцарела и Босилек (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T23:23:29.441Z"
  },
  {
    "id": "predefined-72",
    "recipe_title": "Шпагети Aglio e Olio со Лук и Маслиново Масло (Варијанта 2)",
    "short_description": "Наједноставната и највкусна паста на светот со екстра девствено масло, лук и магдонос.",
    "detected_ingredients": [
      "Шпагети",
      "Свеж лук",
      "Свеж магдонос",
      "Чили снегулки"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Сол"
    ],
    "prep_time": "3 мин",
    "cook_time": "8 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~360 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Шпагети и Свеж лук) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 8 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Внимавајте лукот да не потемни при пржењето за да не добие горчлив вкус.",
    "detailed_ingredients": [
      {
        "item": "Шпагети",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Свеж лук",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Свеж магдонос",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Чили снегулки",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "360 kcal",
      "protein": "20g",
      "carbs": "45g",
      "fats": "18g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Шпагети Aglio e Olio со Лук и Маслиново Масло (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Шпагети Aglio e Olio со Лук и Маслиново Масло (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T22:23:29.441Z"
  },
  {
    "id": "predefined-73",
    "recipe_title": "Пенне Ала Арабијата со Свежи Домати (Варијанта 2)",
    "short_description": "Пикантна италијанска паста во богат сос од зрели домати, лук и луто пиперче.",
    "detected_ingredients": [
      "Пенне паста",
      "Домати",
      "Лук",
      "Лута пиперка"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Сол",
      "Босилек"
    ],
    "prep_time": "5 мин",
    "cook_time": "12 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~390 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Пенне паста и Домати) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 12 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Додајте неколку капки ладно цедено масло пред самото послужување.",
    "detailed_ingredients": [
      {
        "item": "Пенне паста",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Домати",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лута пиперка",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Босилек",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "390 kcal",
      "protein": "30g",
      "carbs": "59g",
      "fats": "14g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Пенне Ала Арабијата со Свежи Домати (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Пенне Ала Арабијата со Свежи Домати (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T21:23:29.441Z"
  },
  {
    "id": "predefined-74",
    "recipe_title": "Таљатели со Лосос и Бел Сос (Варијанта 2)",
    "short_description": "Широки таљатели тестенини со парчиња свеж лосос, лимон и кремаста павлака за готвење.",
    "detected_ingredients": [
      "Таљатели",
      "Филе од лосос",
      "Павлака за готвење",
      "Лимон",
      "Копар"
    ],
    "additional_ingredients": [
      "Путер",
      "Сол",
      "Бел бибер"
    ],
    "prep_time": "10 мин",
    "cook_time": "12 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~480 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Таљатели и Филе од лосос) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 12 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Гответе го лососот кратко за да остане сочен и нежен.",
    "detailed_ingredients": [
      {
        "item": "Таљатели",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Филе од лосос",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Павлака за готвење",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лимон",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Копар",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Путер",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Бел бибер",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "480 kcal",
      "protein": "29g",
      "carbs": "51g",
      "fats": "12g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Таљатели со Лосос и Бел Сос (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Таљатели со Лосос и Бел Сос (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1499028344343-cd173efc68a9?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T20:23:29.441Z"
  },
  {
    "id": "predefined-75",
    "recipe_title": "Домашна Маргарита Пица со Крцкаво Тесто (Варијанта 2)",
    "short_description": "Тенко и крцкаво тесто премачкано со доматен сос, свежа моцарела и листови босилек.",
    "detected_ingredients": [
      "Тесто за пица",
      "Доматно пире",
      "Моцарела",
      "Босилек"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Оригано"
    ],
    "prep_time": "10 мин",
    "cook_time": "12 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~450 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Тесто за пица и Доматно пире) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 12 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Загрејте го плехот во рерната на максимум пред да ја спуштите пицата за крцкаво дно.",
    "detailed_ingredients": [
      {
        "item": "Тесто за пица",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Доматно пире",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Моцарела",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Босилек",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Оригано",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "450 kcal",
      "protein": "24g",
      "carbs": "37g",
      "fats": "10g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Домашна Маргарита Пица со Крцкаво Тесто (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Домашна Маргарита Пица со Крцкаво Тесто (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T19:23:29.441Z"
  },
  {
    "id": "predefined-76",
    "recipe_title": "Мезе Фокача со Рузмарин и Морска Сол (Варијанта 2)",
    "short_description": "Воздушест италијански леб со длабоки вдлабнатини полни со маслиново масло и рузмарин.",
    "detected_ingredients": [
      "Брашно",
      "Квасец",
      "Свеж рузмарин"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Крупна морска сол"
    ],
    "prep_time": "15 мин",
    "cook_time": "20 мин",
    "difficulty": "Лесно",
    "servings": "4 лица",
    "calories": "~290 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Брашно и Квасец) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 20 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Направете длабоки дупки со прстите пред печење за маслото да навлезе внатре.",
    "detailed_ingredients": [
      {
        "item": "Брашно",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Квасец",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Свеж рузмарин",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Крупна морска сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "290 kcal",
      "protein": "31g",
      "carbs": "35g",
      "fats": "21g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Мезе Фокача со Рузмарин и Морска Сол (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Мезе Фокача со Рузмарин и Морска Сол (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T18:23:29.441Z"
  },
  {
    "id": "predefined-77",
    "recipe_title": "Лингвини со Морски Плодови и Бел Сос (Варијанта 2)",
    "short_description": "Лингвини со ракчиња и школки во бел сос од лук, магдонос и неколку капки бело вино.",
    "detected_ingredients": [
      "Лингвини",
      "Ракчиња",
      "Школки",
      "Лук",
      "Магдонос"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Сол",
      "Бибер"
    ],
    "prep_time": "10 мин",
    "cook_time": "15 мин",
    "difficulty": "Средно",
    "servings": "2 лица",
    "calories": "~430 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Лингвини и Ракчиња) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 15 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Додајте ги морските плодови на самиот крај за да не станат жилави.",
    "detailed_ingredients": [
      {
        "item": "Лингвини",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Ракчиња",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Школки",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Магдонос",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Бибер",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "430 kcal",
      "protein": "29g",
      "carbs": "28g",
      "fats": "21g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Лингвини со Морски Плодови и Бел Сос (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Лингвини со Морски Плодови и Бел Сос (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T17:23:29.441Z"
  },
  {
    "id": "predefined-78",
    "recipe_title": "Лазања со Болоњезе Сос и Бешамел (Варијанта 2)",
    "short_description": "Слоевити кори за лазања со бавно крчкан болоњезе сос, свиленкаст бешамел и пармезан.",
    "detected_ingredients": [
      "Кори за лазања",
      "Мелено месо",
      "Млеко",
      "Путер",
      "Кашкавал"
    ],
    "additional_ingredients": [
      "Брашно",
      "Мускатно оревче",
      "Сол"
    ],
    "prep_time": "20 мин",
    "cook_time": "40 мин",
    "difficulty": "Средно",
    "servings": "4 лица",
    "calories": "~580 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Кори за лазања и Мелено месо) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 40 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Оставете ја лазањата да одмори 15 минути по печењето за полесно да се сече на коцки.",
    "detailed_ingredients": [
      {
        "item": "Кори за лазања",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Мелено месо",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Млеко",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Путер",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кашкавал",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Брашно",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Мускатно оревче",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "580 kcal",
      "protein": "21g",
      "carbs": "47g",
      "fats": "17g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Лазања со Болоњезе Сос и Бешамел (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Лазања со Болоњезе Сос и Бешамел (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T16:23:29.441Z"
  },
  {
    "id": "predefined-79",
    "recipe_title": "Киноа Боул со Печено Пилешко и Авокадо (Варијанта 2)",
    "short_description": "Фитнес боул богат со протеини: сварена киноа, сочно пилешко, свежо авокадо и спанаќ.",
    "detected_ingredients": [
      "Киноа",
      "Пилешки гради",
      "Авокадо",
      "Бејби спанаќ",
      "Чери домати"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Лимонов сок",
      "Сол"
    ],
    "prep_time": "10 мин",
    "cook_time": "15 мин",
    "difficulty": "Лесно",
    "servings": "1 лице",
    "calories": "~420 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Киноа и Пилешки гради) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 15 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Испечете го пилешкото на грил тава со малку оригано и сок од лимон.",
    "detailed_ingredients": [
      {
        "item": "Киноа",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Пилешки гради",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Авокадо",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Бејби спанаќ",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Чери домати",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Лимонов сок",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "420 kcal",
      "protein": "30g",
      "carbs": "35g",
      "fats": "21g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Киноа Боул со Печено Пилешко и Авокадо (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Киноа Боул со Печено Пилешко и Авокадо (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T15:23:29.441Z"
  },
  {
    "id": "predefined-80",
    "recipe_title": "Лосос на Скара со Аспарагус и Лимон (Варијанта 2)",
    "short_description": "Крцкаво филе од лосос со крцкав аспарагус на путер и прелив од лимон и лук.",
    "detected_ingredients": [
      "Филе од лосос",
      "Свеж аспарагус",
      "Лимон",
      "Лук"
    ],
    "additional_ingredients": [
      "Путер",
      "Маслиново масло",
      "Морска сол"
    ],
    "prep_time": "5 мин",
    "cook_time": "12 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~460 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Филе од лосос и Свеж аспарагус) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 12 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Печете го лососот прво на страната со кожа 4 минути за совршена крцкавост.",
    "detailed_ingredients": [
      {
        "item": "Филе од лосос",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Свеж аспарагус",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Лимон",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Путер",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Морска сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "460 kcal",
      "protein": "30g",
      "carbs": "37g",
      "fats": "10g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Лосос на Скара со Аспарагус и Лимон (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Лосос на Скара со Аспарагус и Лимон (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T14:23:29.441Z"
  },
  {
    "id": "predefined-81",
    "recipe_title": "Цезар Салата со Грил Пилешко (Варијанта 2)",
    "short_description": "Хрупкава ајсберг салата со печени пилешки ленти, крцкави кротони и домашен Цезар прелив.",
    "detected_ingredients": [
      "Ајсберг салата",
      "Пилешки гради",
      "Пармезан",
      "Јогурт"
    ],
    "additional_ingredients": [
      "Кротони",
      "Маслиново масло",
      "Лимон"
    ],
    "prep_time": "10 мин",
    "cook_time": "10 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~380 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Ајсберг салата и Пилешки гради) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Направете го преливот со јогурт и сенф за помалку калории и повеќе свежина.",
    "detailed_ingredients": [
      {
        "item": "Ајсберг салата",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Пилешки гради",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Пармезан",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Јогурт",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кротони",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Лимон",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "380 kcal",
      "protein": "34g",
      "carbs": "46g",
      "fats": "14g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Цезар Салата со Грил Пилешко (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Цезар Салата со Грил Пилешко (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T13:23:29.441Z"
  },
  {
    "id": "predefined-82",
    "recipe_title": "Протеински Палачинки од Овес и Банана (Варијанта 2)",
    "short_description": "Брзи и здрави палачинки без брашно и шеќер, направени од овесни снегулки, банана и јајце.",
    "detected_ingredients": [
      "Зрела банана",
      "Овесни снегулки",
      "Јајце",
      "Млеко"
    ],
    "additional_ingredients": [
      "Цимет",
      "Мед"
    ],
    "prep_time": "5 мин",
    "cook_time": "8 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~310 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Зрела банана и Овесни снегулки) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 8 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Изблендирајте ги сите состојки во блендер за 30 секунди за мазно тесто.",
    "detailed_ingredients": [
      {
        "item": "Зрела банана",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Овесни снегулки",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Јајце",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Млеко",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Цимет",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Мед",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "310 kcal",
      "protein": "23g",
      "carbs": "47g",
      "fats": "23g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Протеински Палачинки од Овес и Банана (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Протеински Палачинки од Овес и Банана (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T12:23:29.441Z"
  },
  {
    "id": "predefined-83",
    "recipe_title": "Тофу Скилет со Брокула и Сусам (Варијанта 2)",
    "short_description": "Веганско јадење полно со растителни протеини: златно тофу со свежа брокула и соја сос.",
    "detected_ingredients": [
      "Тофу",
      "Брокула",
      "Морков",
      "Сусам"
    ],
    "additional_ingredients": [
      "Соја сос",
      "Сусамово масло",
      "Ѓумбир"
    ],
    "prep_time": "10 мин",
    "cook_time": "12 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~290 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Тофу и Брокула) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 12 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Исцедете ја добро течноста од тофуто со салфетка пред пржење за екстра крцкавост.",
    "detailed_ingredients": [
      {
        "item": "Тофу",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Брокула",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Морков",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Сусам",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сусамово масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Ѓумбир",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "290 kcal",
      "protein": "25g",
      "carbs": "37g",
      "fats": "16g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Тофу Скилет со Брокула и Сусам (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Тофу Скилет со Брокула и Сусам (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T11:23:29.441Z"
  },
  {
    "id": "predefined-84",
    "recipe_title": "Ницоис Салата со Туна и Варени Јајца (Варијанта 2)",
    "short_description": "Француска класична салата со парчиња туна, варени јајца, компир и маслинки.",
    "detected_ingredients": [
      "Конзерва туна",
      "Јајца",
      "Млад компир",
      "Маслинки",
      "Зелена салата"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Лимон",
      "Сол"
    ],
    "prep_time": "10 мин",
    "cook_time": "10 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~350 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Конзерва туна и Јајца) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Варете ги јајцата точно 7 минути за кремаста жолчка.",
    "detailed_ingredients": [
      {
        "item": "Конзерва туна",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Јајца",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Млад компир",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслинки",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Зелена салата",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Лимон",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "350 kcal",
      "protein": "30g",
      "carbs": "33g",
      "fats": "12g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Ницоис Салата со Туна и Варени Јајца (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Ницоис Салата со Туна и Варени Јајца (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T10:23:29.441Z"
  },
  {
    "id": "predefined-85",
    "recipe_title": "Ќофтиња од Мисиркино Месо со Спанаќ (Варијанта 2)",
    "short_description": "Лесни и сочни печени ќофтиња од мисиркино месо збогатени со свеж спанаќ и лук.",
    "detected_ingredients": [
      "Мисиркино мелено месо",
      "Свеж спанаќ",
      "Јајце",
      "Лук"
    ],
    "additional_ingredients": [
      "Овесни снегулки",
      "Сол",
      "Бибер"
    ],
    "prep_time": "10 мин",
    "cook_time": "20 мин",
    "difficulty": "Лесно",
    "servings": "3 лица",
    "calories": "~320 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Мисиркино мелено месо и Свеж спанаќ) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 20 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Печете ги во рерна на хартија за печење без додадено масло.",
    "detailed_ingredients": [
      {
        "item": "Мисиркино мелено месо",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Свеж спанаќ",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Јајце",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Овесни снегулки",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Бибер",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "320 kcal",
      "protein": "15g",
      "carbs": "51g",
      "fats": "20g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Ќофтиња од Мисиркино Месо со Спанаќ (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Ќофтиња од Мисиркино Месо со Спанаќ (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1484723091739-00a69a997ef2?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T09:23:29.441Z"
  },
  {
    "id": "predefined-86",
    "recipe_title": "Печен Карфиол Стек со Тахини Сос (Варијанта 2)",
    "short_description": "Дебели кришки карфиол запечени со ким и куркума, прелиени со кремаст тахини сос.",
    "detected_ingredients": [
      "Карфиол",
      "Тахини паста",
      "Лимон",
      "Магдонос"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Куркума",
      "Сол"
    ],
    "prep_time": "5 мин",
    "cook_time": "20 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~210 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Карфиол и Тахини паста) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 20 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Печете на 200°C додека рабовите не добијат темна златна боја.",
    "detailed_ingredients": [
      {
        "item": "Карфиол",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Тахини паста",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Лимон",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Магдонос",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Куркума",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "210 kcal",
      "protein": "22g",
      "carbs": "57g",
      "fats": "22g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Печен Карфиол Стек со Тахини Сос (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Печен Карфиол Стек со Тахини Сос (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T08:23:29.441Z"
  },
  {
    "id": "predefined-87",
    "recipe_title": "Поке Боул со Свеж Лосос и Едамаме (Варијанта 2)",
    "short_description": "Хавајски хранлив боул со мариниран лосос, ориз, авокадо, краставица и сусам.",
    "detected_ingredients": [
      "Свеж лосос",
      "Ориз",
      "Авокадо",
      "Краставица",
      "Едамаме"
    ],
    "additional_ingredients": [
      "Соја сос",
      "Сусамово масло"
    ],
    "prep_time": "15 мин",
    "cook_time": "0 мин",
    "difficulty": "Лесно",
    "servings": "1 лице",
    "calories": "~440 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Свеж лосос и Ориз) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 0 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Исечете го лососот на еднакви коцки и маринирајте го 10 минути во соја сос.",
    "detailed_ingredients": [
      {
        "item": "Свеж лосос",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Ориз",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Авокадо",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Краставица",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Едамаме",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сусамово масло",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "440 kcal",
      "protein": "28g",
      "carbs": "49g",
      "fats": "19g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Поке Боул со Свеж Лосос и Едамаме (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Поке Боул со Свеж Лосос и Едамаме (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T07:23:29.441Z"
  },
  {
    "id": "predefined-88",
    "recipe_title": "Густа Леќа Чорба со Моркови и Ѓумбир (Варијанта 2)",
    "short_description": "Топла и заситувачка чорба од црвена леќа, рендан ѓумбир и моркови со сок од лимон.",
    "detected_ingredients": [
      "Црвена леќа",
      "Моркови",
      "Свеж ѓумбир",
      "Кромид"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Ким",
      "Сол"
    ],
    "prep_time": "10 мин",
    "cook_time": "25 мин",
    "difficulty": "Лесно",
    "servings": "3 лица",
    "calories": "~280 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Црвена леќа и Моркови) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 25 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Црвената леќа се вари за само 20 минути без претходно киснење.",
    "detailed_ingredients": [
      {
        "item": "Црвена леќа",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Моркови",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Свеж ѓумбир",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кромид",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Ким",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "280 kcal",
      "protein": "33g",
      "carbs": "38g",
      "fats": "12g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Густа Леќа Чорба со Моркови и Ѓумбир (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Густа Леќа Чорба со Моркови и Ѓумбир (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T06:23:29.441Z"
  },
  {
    "id": "predefined-89",
    "recipe_title": "Пад Тај со Свежи Ракчиња и Кикирики (Варијанта 2)",
    "short_description": "Тајландски оризови нудли пржени во вок со ракчиња, јајце, тофу и крцкави кикирики.",
    "detected_ingredients": [
      "Оризови нудли",
      "Ракчиња",
      "Јајце",
      "Млад кромид",
      "Печени кикирики"
    ],
    "additional_ingredients": [
      "Соја сос",
      "Лимон",
      "Масло"
    ],
    "prep_time": "10 мин",
    "cook_time": "10 мин",
    "difficulty": "Средно",
    "servings": "2 лица",
    "calories": "~470 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Оризови нудли и Ракчиња) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Пржете на најсилен оган во вок тава постојано мешајќи.",
    "detailed_ingredients": [
      {
        "item": "Оризови нудли",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Ракчиња",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Јајце",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Млад кромид",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Печени кикирики",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Лимон",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Масло",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "470 kcal",
      "protein": "23g",
      "carbs": "35g",
      "fats": "12g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Пад Тај со Свежи Ракчиња и Кикирики (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Пад Тај со Свежи Ракчиња и Кикирики (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T05:23:29.441Z"
  },
  {
    "id": "predefined-90",
    "recipe_title": "Пилешко во Кари Сос со Басмати Ориз (Варијанта 2)",
    "short_description": "Сочно пилешко филе крчкано во ароматичен жолт кари сос со кокосово млеко и ориз.",
    "detected_ingredients": [
      "Пилешко филе",
      "Кокосово млеко",
      "Басмати ориз",
      "Кромид"
    ],
    "additional_ingredients": [
      "Кари во прав",
      "Масло",
      "Сол"
    ],
    "prep_time": "10 мин",
    "cook_time": "20 мин",
    "difficulty": "Лесно",
    "servings": "3 лица",
    "calories": "~490 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Пилешко филе и Кокосово млеко) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 20 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Пропржете го кари прашокот во масло 30 секунди за да се ослободат етеричните масла.",
    "detailed_ingredients": [
      {
        "item": "Пилешко филе",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Кокосово млеко",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Басмати ориз",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кромид",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кари во прав",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "490 kcal",
      "protein": "20g",
      "carbs": "36g",
      "fats": "18g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Пилешко во Кари Сос со Басмати Ориз (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Пилешко во Кари Сос со Басмати Ориз (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T04:23:29.441Z"
  },
  {
    "id": "predefined-91",
    "recipe_title": "Крцкав Пржен Ориз со Јајце и Зеленчук (Варијанта 2)",
    "short_description": "Идеален zero-waste рецепт: вчерашен сварен ориз испржен со јајца, грашок и соја сос.",
    "detected_ingredients": [
      "Варен ориз",
      "Јајца",
      "Замрзнат грашок",
      "Млад кромид"
    ],
    "additional_ingredients": [
      "Соја сос",
      "Масло",
      "Бибер"
    ],
    "prep_time": "5 мин",
    "cook_time": "8 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~340 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Варен ориз и Јајца) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 8 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Користете ладен ориз од фрижидер за зрната да останат одвоени и крцкави.",
    "detailed_ingredients": [
      {
        "item": "Варен ориз",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Јајца",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Замрзнат грашок",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Млад кромид",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Бибер",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "340 kcal",
      "protein": "33g",
      "carbs": "54g",
      "fats": "22g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Крцкав Пржен Ориз со Јајце и Зеленчук (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Крцкав Пржен Ориз со Јајце и Зеленчук (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T03:23:29.441Z"
  },
  {
    "id": "predefined-92",
    "recipe_title": "Рамен Боул со Меко Јајце и Печурки (Варијанта 2)",
    "short_description": "Јапонски рамен нудли во богата супа со маринирано ровко јајце, печурки и сусам.",
    "detected_ingredients": [
      "Рамен нудли",
      "Јајце",
      "Шампињони",
      "Млад кромид"
    ],
    "additional_ingredients": [
      "Соја сос",
      "Бујон",
      "Сусамово масло"
    ],
    "prep_time": "10 мин",
    "cook_time": "15 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~410 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Рамен нудли и Јајце) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 15 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Варете го јајцето точно 6 минути и веднаш ставете го во ледена вода.",
    "detailed_ingredients": [
      {
        "item": "Рамен нудли",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Јајце",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Шампињони",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Млад кромид",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Бујон",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сусамово масло",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "410 kcal",
      "protein": "33g",
      "carbs": "47g",
      "fats": "10g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Рамен Боул со Меко Јајце и Печурки (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Рамен Боул со Меко Јајце и Печурки (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T02:23:29.441Z"
  },
  {
    "id": "predefined-93",
    "recipe_title": "Теријаки Лосос со Задушен Грашок (Варијанта 2)",
    "short_description": "Глазирано парче лосос во слатко-солен теријаки сос послужено со свеж грашок.",
    "detected_ingredients": [
      "Лосос",
      "Грашок",
      "Сусам",
      "Лук"
    ],
    "additional_ingredients": [
      "Соја сос",
      "Мед",
      "Масло"
    ],
    "prep_time": "5 мин",
    "cook_time": "10 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~430 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Лосос и Грашок) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Преливајте го лососот со сосот во тавата додека се згусне во сјајна глазура.",
    "detailed_ingredients": [
      {
        "item": "Лосос",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Грашок",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Сусам",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Мед",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Масло",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "430 kcal",
      "protein": "30g",
      "carbs": "57g",
      "fats": "12g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Теријаки Лосос со Задушен Грашок (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Теријаки Лосос со Задушен Грашок (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T01:23:29.441Z"
  },
  {
    "id": "predefined-94",
    "recipe_title": "Стир-Фрај Говедско Месо со Брокула (Варијанта 2)",
    "short_description": "Тенки ленти јунешко месо брзо испржени со цветови свежа брокула, лук и ѓумбир.",
    "detected_ingredients": [
      "Јунешко филе",
      "Брокула",
      "Свеж ѓумбир",
      "Лук"
    ],
    "additional_ingredients": [
      "Соја сос",
      "Масло",
      "Пченкарен скроб"
    ],
    "prep_time": "10 мин",
    "cook_time": "10 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~390 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Јунешко филе и Брокула) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Сечете го месото напречно на влакната за да остане максимално меко.",
    "detailed_ingredients": [
      {
        "item": "Јунешко филе",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Брокула",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Свеж ѓумбир",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Лук",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Пченкарен скроб",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "390 kcal",
      "protein": "27g",
      "carbs": "48g",
      "fats": "15g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Стир-Фрај Говедско Месо со Брокула (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Стир-Фрај Говедско Месо со Брокула (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1499028344343-cd173efc68a9?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-27T00:23:29.441Z"
  },
  {
    "id": "predefined-95",
    "recipe_title": "Тофу во Црвено Кари со Зеленчук (Варијанта 2)",
    "short_description": "Тајландски ручек со крцкаво тофу, пиперка и тиквички во црвен кари сос.",
    "detected_ingredients": [
      "Тофу",
      "Тиквичка",
      "Црвена пиперка",
      "Кокосово млеко"
    ],
    "additional_ingredients": [
      "Црвена кари паста",
      "Масло",
      "Сол"
    ],
    "prep_time": "10 мин",
    "cook_time": "15 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~320 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Тофу и Тиквичка) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 15 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Оставете го тофуто да впие од сосот неколку минути пред послужување.",
    "detailed_ingredients": [
      {
        "item": "Тофу",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Тиквичка",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Црвена пиперка",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Кокосово млеко",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Црвена кари паста",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "320 kcal",
      "protein": "34g",
      "carbs": "35g",
      "fats": "15g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Тофу во Црвено Кари со Зеленчук (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Тофу во Црвено Кари со Зеленчук (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-26T23:23:29.441Z"
  },
  {
    "id": "predefined-96",
    "recipe_title": "Јакисоба Нудли со Зелка и Морков (Варијанта 2)",
    "short_description": "Брзи вок нудли со тенко сечкана зелка, моркови и богат јакисоба сос.",
    "detected_ingredients": [
      "Нудли",
      "Свежа зелка",
      "Морков",
      "Млад кромид"
    ],
    "additional_ingredients": [
      "Вустершир сос",
      "Соја сос",
      "Масло"
    ],
    "prep_time": "5 мин",
    "cook_time": "10 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~350 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Нудли и Свежа зелка) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Зелката треба да остане малку крцкава при брзото пржење.",
    "detailed_ingredients": [
      {
        "item": "Нудли",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Свежа зелка",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Морков",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Млад кромид",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Вустершир сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Масло",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "350 kcal",
      "protein": "17g",
      "carbs": "48g",
      "fats": "17g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Јакисоба Нудли со Зелка и Морков (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Јакисоба Нудли со Зелка и Морков (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-26T22:23:29.441Z"
  },
  {
    "id": "predefined-97",
    "recipe_title": "Корејски Бибимбап со Јајце на Око (Варијанта 2)",
    "short_description": "Шарен корејски боул со ориз, сотиран спанаќ, моркови, печурки и пржено јајце.",
    "detected_ingredients": [
      "Ориз",
      "Јајце",
      "Спанаќ",
      "Морков",
      "Печурки"
    ],
    "additional_ingredients": [
      "Сусамово масло",
      "Соја сос",
      "Чили"
    ],
    "prep_time": "15 мин",
    "cook_time": "10 мин",
    "difficulty": "Средно",
    "servings": "1 лице",
    "calories": "~460 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Ориз и Јајце) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 10 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Измешајте ги сите состојки заедно со течната жолчка од јајцето пред јадење.",
    "detailed_ingredients": [
      {
        "item": "Ориз",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Јајце",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Спанаќ",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Морков",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Печурки",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Сусамово масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Соја сос",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Чили",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "460 kcal",
      "protein": "18g",
      "carbs": "28g",
      "fats": "15g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Корејски Бибимбап со Јајце на Око (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Корејски Бибимбап со Јајце на Око (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-26T21:23:29.441Z"
  },
  {
    "id": "predefined-98",
    "recipe_title": "Мисо Супа со Вакаме Алги и Тофу (Варијанта 2)",
    "short_description": "Традиционална јапонска супа за детокс и енергија со мисо паста, тофу и млад кромид.",
    "detected_ingredients": [
      "Мисо паста",
      "Тофу",
      "Млад кромид"
    ],
    "additional_ingredients": [
      "Вода",
      "Сусамово масло"
    ],
    "prep_time": "3 мин",
    "cook_time": "5 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~120 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Мисо паста и Тофу) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 5 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Не дозволувајте мисо супата да зоврие силно за да ги зачувате корисните пробиотици.",
    "detailed_ingredients": [
      {
        "item": "Мисо паста",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Тофу",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Млад кромид",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Вода",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сусамово масло",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "120 kcal",
      "protein": "23g",
      "carbs": "29g",
      "fats": "19g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Мисо Супа со Вакаме Алги и Тофу (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Мисо Супа со Вакаме Алги и Тофу (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-26T20:23:29.441Z"
  },
  {
    "id": "predefined-99",
    "recipe_title": "Крцкава Кесадила со Пилешко и Сирење (Варијанта 2)",
    "short_description": "Тортиља полнета со парчиња печено пилешко, пченка и растопен кашкавал запечена на сува тава.",
    "detected_ingredients": [
      "Тортиљи",
      "Пилешко филе",
      "Кашкавал",
      "Пченка од конзерва"
    ],
    "additional_ingredients": [
      "Путер",
      "Оригано"
    ],
    "prep_time": "5 мин",
    "cook_time": "6 мин",
    "difficulty": "Лесно",
    "servings": "1 лице",
    "calories": "~410 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Тортиљи и Пилешко филе) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 6 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Притиснете ја тортиљата со чинија додека се пече во тавата за рамномерен крцкав слој.",
    "detailed_ingredients": [
      {
        "item": "Тортиљи",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Пилешко филе",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Кашкавал",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Пченка од конзерва",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Путер",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Оригано",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "410 kcal",
      "protein": "19g",
      "carbs": "32g",
      "fats": "13g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Крцкава Кесадила со Пилешко и Сирење (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Крцкава Кесадила со Пилешко и Сирење (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-26T19:23:29.441Z"
  },
  {
    "id": "predefined-100",
    "recipe_title": "Кремаста Шакшука со Јајца и Фета (Варијанта 2)",
    "short_description": "Блискоисточен појадок од јајца поширани во сочен сос од домати, пиперки и зачини со фета.",
    "detected_ingredients": [
      "Јајца",
      "Зрели домати",
      "Пиперки",
      "Фета сирење"
    ],
    "additional_ingredients": [
      "Маслиново масло",
      "Ким",
      "Сол"
    ],
    "prep_time": "5 мин",
    "cook_time": "12 мин",
    "difficulty": "Лесно",
    "servings": "2 лица",
    "calories": "~340 kcal",
    "instructions": [
      "Исечкајте ги главните намирници (Јајца и Зрели домати) на еднакви парчиња.",
      "Во соодветен сад загрејте малку маслиново масло или путер.",
      "Динстајте или печете според упатството точно 12 мин.",
      "Зачинете по вкус и послужете веднаш додека е свежо и топло!"
    ],
    "chef_tip": "Направете мали дупчиња во доматниот сос и спуштете ги јајцата внатре едно по едно.",
    "detailed_ingredients": [
      {
        "item": "Јајца",
        "amount": "250g",
        "fromFridge": true
      },
      {
        "item": "Зрели домати",
        "amount": "150g",
        "fromFridge": true
      },
      {
        "item": "Пиперки",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Фета сирење",
        "amount": "2 парчиња",
        "fromFridge": true
      },
      {
        "item": "Маслиново масло",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Ким",
        "amount": "по потреба",
        "fromFridge": false
      },
      {
        "item": "Сол",
        "amount": "по потреба",
        "fromFridge": false
      }
    ],
    "nutrition": {
      "calories": "340 kcal",
      "protein": "30g",
      "carbs": "44g",
      "fats": "20g"
    },
    "drink_pairing": {
      "type": "wine",
      "title": "Препорачано Селектирано Вино",
      "description": "Ароматичен пијалак специјално усогласен со профилот на јадењето",
      "pairing_notes": "Свежите ноти и избалансираната киселост ја нагласуваат секоја состојка."
    },
    "cost_savings": {
      "home_cost": "140 ден.",
      "restaurant_cost": "480 ден.",
      "food_saved_grams": "420g",
      "monthly_estimate": "4.800 ден."
    },
    "meal_plan": [
      {
        "day": "Ден 1",
        "breakfast": "Кремаста Шакшука со Јајца и Фета (Варијанта 2)",
        "lunch": "Свежа мешана салата",
        "dinner": "Топла чорба од зеленчук"
      },
      {
        "day": "Ден 2",
        "breakfast": "Омлет со билки",
        "lunch": "Кремаста Шакшука со Јајца и Фета (Варијанта 2)",
        "dinner": "Крцкав препечен тост"
      },
      {
        "day": "Ден 3",
        "breakfast": "Кајгана со млад кромид",
        "lunch": "Паста со домати",
        "dinner": "Запечен зеленчук"
      }
    ],
    "image_url": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
    "created_at": "2026-11-26T18:23:29.441Z"
  }
];

export function getPredefinedRecipes(lang: Language): GeneratedRecipe[] {
  return lang === 'mk' ? PREDEFINED_RECIPES : PREDEFINED_RECIPES_EN;
}
