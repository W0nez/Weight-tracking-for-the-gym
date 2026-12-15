# Дневник зала: сборка APK

Данные лежат в файле `gym-weights.json` и папке `photos/` во внутренней памяти приложения (Capacitor Filesystem).
Полную копию (данные, фото, настройки) сохраняет кнопка «Экспорт» в «Документы/GymTracker/», а восстанавливает «Импорт из файла».

## Способ 1. Без Android Studio (GitHub)
1. Создай репозиторий на github.com и загрузи все файлы проекта из корня репозитория, включая `.github`.
2. Вкладка Actions → Build APK → Run workflow.
3. Скачай `gym-weights-apk` из Artifacts, внутри `app-debug.apk`, и установи на телефон.

## Способ 2. Локально (Node 18+, JDK 17, Android SDK)
```
npm install
npx cap add android
```
Затем в `android/app/src/main/AndroidManifest.xml` перед `<application` добавь:
```
<uses-permission android:name="android.permission.CAMERA" />
<uses-feature android:name="android.hardware.camera" android:required="false" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="29" />
```
и атрибут `android:requestLegacyExternalStorage="true"` в тег `<application`. После этого:
```
npx cap sync android
cd android && ./gradlew assembleDebug
```
APK: `android/app/build/outputs/apk/debug/app-debug.apk`.

## Встроенные фото тренажёров
Положи JPG в `www/img/machines/` (имена в `www/img/machines/README.txt`), затем заново собери APK.
