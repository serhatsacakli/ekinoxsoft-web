# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## Canlı sitede demo talebi

Form, Cloudflare Pages üzerinde `/api/demo-request` adresine gönderilir. Pages projesinin **Settings → Variables and Secrets** bölümünde üretim ortamı için şu değerleri tanımlayın.

| Değişken | Değer |
| --- | --- |
| `RESEND_API_KEY` | Resend gönderim anahtarı. Cloudflare'da secret olarak kaydedin. |
| `DEMO_FROM_EMAIL` | Resend'de doğrulanmış alan adındaki gönderici adresi. |
| `DEMO_TO_EMAIL` | Demo taleplerini alacak ekip posta kutusu. |

Proje kökündeki `functions/` dizinini içeren bir Pages dağıtımı yapın. Vite geliştirme sunucusu tek başına Pages Function'ı çalıştırmaz. Dağıtım sonrası formu göndererek hem Resend kaydını hem alıcı posta kutusunu kontrol edin. Ziyaretçinin adresi yanıt adresi olarak eklenir.

## Herkese açık ürün asistanı

Ürün asistanı Cloudflare Pages üzerinden Coreware AI’deki ayrı ürün servisine bağlanır. Üretim ortamında `PUBLIC_ASSISTANT_ORIGIN` değişkenini Cloudflare Tunnel HTTPS adresine, `PUBLIC_ASSISTANT_SECRET` gizli değişkenini de ürün servisinin ortak anahtarına ayarlayın. Her iki değer mevcut olduğunda sohbet düğmesi görünür. Ürün servisi yalnızca herkese açık ürün sayfalarına dayanır.
