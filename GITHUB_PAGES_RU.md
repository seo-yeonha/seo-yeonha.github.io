# Публикация на GitHub Pages без платного хостинга

Эта инструкция публикует лендинг бесплатно через GitHub Pages. Zomro и другой хостинг не нужны.

## 1. Создать репозиторий

1. Зайди на GitHub.
2. Нажми `New repository`.
3. Назови репозиторий, например:

```text
my-links
```

4. Выбери `Public`.
5. Нажми `Create repository`.

## 2. Загрузить файлы

В репозитории нажми:

```text
Add file -> Upload files
```

Загрузи все файлы и папки из этого проекта:

```text
index.html
styles.css
app.js
data/
uploads/
assets/
favicon.ico
favicon.png
apple-touch-icon.png
site.webmanifest
.nojekyll
```

Потом нажми:

```text
Commit changes
```

## 3. Включить GitHub Pages

1. Открой `Settings` репозитория.
2. В левом меню открой `Pages`.
3. В блоке `Build and deployment` выбери:

```text
Source: Deploy from a branch
Branch: main
Folder: / (root)
```

4. Нажми `Save`.

Через несколько минут GitHub покажет ссылку вида:

```text
https://USERNAME.github.io/REPOSITORY/
```

## 4. Если нужен свой домен

Если домена нет, этот раздел можно пропустить.

Если домен есть:

1. В `Settings -> Pages` найди `Custom domain`.
2. Введи свой домен, например:

```text
example.com
```

3. Нажми `Save`.
4. GitHub создаст файл `CNAME` автоматически или попросит добавить его.

В DNS домена нужно указать записи GitHub Pages:

```text
A     @     185.199.108.153
A     @     185.199.109.153
A     @     185.199.110.153
A     @     185.199.111.153
CNAME www   USERNAME.github.io
```

Где `USERNAME` - твой логин GitHub.

## 5. HTTPS

После привязки домена GitHub может выпускать сертификат от нескольких минут до 24 часов.

Когда в `Settings -> Pages` станет доступна галочка:

```text
Enforce HTTPS
```

включи ее.

Важно: `http://` может показываться как "не защищено". Нормальный адрес должен начинаться с:

```text
https://
```

## 6. Как обновлять сайт потом

Чтобы поменять текст или ссылки:

1. Открой файл `data/content.json` на GitHub.
2. Нажми карандаш.
3. Измени нужные строки.
4. Нажми `Commit changes`.

Чтобы поменять картинки:

1. Загрузи новые файлы в `uploads/`.
2. Обнови пути в `data/content.json`.
3. Нажми `Commit changes`.

Через 1-3 минуты сайт обновится.
