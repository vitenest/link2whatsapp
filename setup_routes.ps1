$routes = @(
    "tools",
    "whatsapp-link-generator",
    "whatsapp-link-with-message",
    "whatsapp-click-to-chat",
    "whatsapp-number-link",
    "whatsapp-url-generator",
    "whatsapp-qr-code-generator",
    "whatsapp-business-qr-code",
    "whatsapp-message-qr",
    "whatsapp-button-generator",
    "whatsapp-floating-button",
    "whatsapp-live-chat-widget",
    "whatsapp-html-generator",
    "whatsapp-cta-generator",
    "whatsapp-message-generator",
    "whatsapp-sales-message-generator",
    "whatsapp-support-message-generator",
    "whatsapp-follow-up-message-generator",
    "whatsapp-link-tester",
    "whatsapp-link-tracker",
    "whatsapp-qr-tracker",
    "whatsapp-campaign-tracker",
    "guides",
    "business",
    "about",
    "contact",
    "faq",
    "privacy",
    "terms",
    "login",
    "register",
    "dashboard",
    "admin"
)

$baseDir = "c:\Development\vitenest\link2whatsapp\src\app"

foreach ($route in $routes) {
    $dir = Join-Path $baseDir $route
    if (-not (Test-Path $dir)) {
        New-Item -ItemType Directory -Force -Path $dir | Out-Null
    }
    
    $file = Join-Path $dir "page.tsx"
    
    $title = $route -replace '-', ' '
    $title = (Get-Culture).TextInfo.ToTitleCase($title)

    $content = @"
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '$title | Link2WhatsApp',
  description: 'Free WhatsApp tools for links, QR codes, widgets and analytics.',
};

export default function Page() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">$title</h1>
      <p className="text-gray-600 text-lg">Content for $route</p>
    </div>
  );
}
"@
    Set-Content -Path $file -Value $content -Encoding UTF8
}

Write-Host "All routes created successfully!"
