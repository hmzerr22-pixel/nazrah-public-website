# NAZRAH public website

Independent, buildless public presentation website for the NAZRAH commodity intelligence and trade operations platform.

## Online website

The public website is deployed through GitHub Pages from this repository.

<https://hmzerr22-pixel.github.io/nazrah-public-website/>

## Local preview

From the project root:

```powershell
python -m http.server 3020 --directory dist
```

Then open `http://127.0.0.1:3020`.

The request-demo form prepares a `mailto:` draft addressed to `nazrah.aichat@gmail.com`, using the visitor's supplied company details. The visitor completes sending in their own email application. The form itself does not send to a backend or email API, and requires no server email credentials.

The interface says a draft was prepared and does not claim the message was delivered. If no mail application is configured, the visitor can copy the request text. The Privacy Policy describes this flow. Language/theme preferences and any legacy request drafts may remain in browser storage until cleared by the visitor.
