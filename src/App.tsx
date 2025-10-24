import { useState, useRef } from 'react'
import './App.css'
import { Download, Upload, Type, Palette, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import html2canvas from 'html2canvas'

interface MemeTemplate {
  id: string
  name: string
  topText: string
  bottomText: string
  backgroundColor: string
  textColor: string
  accentColor: string
  emoji: string
}

const templates: MemeTemplate[] = [
  {
    id: 'fountain',
    name: 'Stop Fountain Donations',
    topText: 'BOOSTING POSTS WITHOUT TARGETING',
    bottomText: 'Stop the fountain donations 💸\nLet Valasys Media UAE handle ads',
    backgroundColor: '#1a1a2e',
    textColor: '#ffffff',
    accentColor: '#ff6b6b',
    emoji: '🚫💸'
  },
  {
    id: 'targeting',
    name: 'Smart Targeting',
    topText: 'RANDOM BOOSTING',
    bottomText: 'Strategic Ad Targeting\nValasys Media UAE knows the way',
    backgroundColor: '#16213e',
    textColor: '#ffffff',
    accentColor: '#00d4ff',
    emoji: '🎯✨'
  },
  {
    id: 'roi',
    name: 'ROI Focus',
    topText: 'SPENDING WITHOUT STRATEGY',
    bottomText: 'Real ROI with Valasys Media UAE\nEvery dirham counts 💰',
    backgroundColor: '#0f3460',
    textColor: '#ffffff',
    accentColor: '#00ff88',
    emoji: '📈💰'
  },
  {
    id: 'expert',
    name: 'Expert Management',
    topText: 'DIY AD DISASTERS',
    bottomText: 'Let the experts at Valasys Media UAE\nTurn clicks into customers',
    backgroundColor: '#2d132c',
    textColor: '#ffffff',
    accentColor: '#ff1744',
    emoji: '🎪➡️🏆'
  },
  {
    id: 'waste',
    name: 'Stop Wasting',
    topText: 'THROWING MONEY AT ADS',
    bottomText: 'Smart spending with Valasys Media UAE\nResults that actually matter',
    backgroundColor: '#1b262c',
    textColor: '#ffffff',
    accentColor: '#ffd700',
    emoji: '💸➡️💎'
  }
]

function App() {
  const [selectedTemplate, setSelectedTemplate] = useState<MemeTemplate>(templates[0])
  const [topText, setTopText] = useState(templates[0].topText)
  const [bottomText, setBottomText] = useState(templates[0].bottomText)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [fontSize, setFontSize] = useState(32)
  const [textColor, setTextColor] = useState('#ffffff')
  const [backgroundColor, setBackgroundColor] = useState(templates[0].backgroundColor)
  const memeRef = useRef<HTMLDivElement>(null)

  const handleTemplateChange = (template: MemeTemplate) => {
    setSelectedTemplate(template)
    setTopText(template.topText)
    setBottomText(template.bottomText)
    setBackgroundColor(template.backgroundColor)
    setTextColor(template.textColor)
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const downloadMeme = async () => {
    if (memeRef.current) {
      const canvas = await html2canvas(memeRef.current, {
        backgroundColor: null,
        scale: 2,
        width: 1080,
        height: 1920
      })
      const link = document.createElement('a')
      link.download = 'valasys-media-meme.png'
      link.href = canvas.toDataURL()
      link.click()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <Sparkles className="text-yellow-400" size={48} />
            Instagram Story Meme Generator
          </h1>
          <p className="text-xl text-blue-200">Create viral digital marketing memes for Valasys Media UAE</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Controls */}
          <div className="space-y-6">
            <Card className="p-6 bg-white/10 backdrop-blur-lg border-white/20">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Palette size={24} />
                Choose Template
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {templates.map((template) => (
                  <Button
                    key={template.id}
                    onClick={() => handleTemplateChange(template)}
                    className={`w-full justify-start text-left p-4 h-auto ${
                      selectedTemplate.id === template.id
                        ? 'bg-blue-600 hover:bg-blue-700'
                        : 'bg-white/20 hover:bg-white/30'
                    }`}
                  >
                    <span className="text-2xl mr-3">{template.emoji}</span>
                    <span className="font-semibold">{template.name}</span>
                  </Button>
                ))}
              </div>
            </Card>

            <Card className="p-6 bg-white/10 backdrop-blur-lg border-white/20">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Upload size={24} />
                Upload Image (Optional)
              </h2>
              <Input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="bg-white/20 border-white/30 text-white"
              />
            </Card>

            <Card className="p-6 bg-white/10 backdrop-blur-lg border-white/20">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Type size={24} />
                Customize Text
              </h2>
              <div className="space-y-4">
                <div>
                  <Label className="text-white mb-2 block">Top Text</Label>
                  <Input
                    value={topText}
                    onChange={(e) => setTopText(e.target.value)}
                    className="bg-white/20 border-white/30 text-white"
                    placeholder="Enter top text"
                  />
                </div>
                <div>
                  <Label className="text-white mb-2 block">Bottom Text</Label>
                  <textarea
                    value={bottomText}
                    onChange={(e) => setBottomText(e.target.value)}
                    className="w-full p-3 rounded-md bg-white/20 border border-white/30 text-white min-h-24"
                    placeholder="Enter bottom text"
                  />
                </div>
                <div>
                  <Label className="text-white mb-2 block">Font Size: {fontSize}px</Label>
                  <Slider
                    value={[fontSize]}
                    onValueChange={(value) => setFontSize(value[0])}
                    min={20}
                    max={60}
                    step={2}
                    className="w-full"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-white mb-2 block">Text Color</Label>
                    <Input
                      type="color"
                      value={textColor}
                      onChange={(e) => setTextColor(e.target.value)}
                      className="h-12 cursor-pointer"
                    />
                  </div>
                  <div>
                    <Label className="text-white mb-2 block">Background</Label>
                    <Input
                      type="color"
                      value={backgroundColor}
                      onChange={(e) => setBackgroundColor(e.target.value)}
                      className="h-12 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </Card>

            <Button
              onClick={downloadMeme}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-6 text-xl"
            >
              <Download className="mr-2" size={24} />
              Download Instagram Story
            </Button>
          </div>

          {/* Right Panel - Preview */}
          <div className="lg:sticky lg:top-8 h-fit">
            <Card className="p-6 bg-white/10 backdrop-blur-lg border-white/20">
              <h2 className="text-2xl font-bold text-white mb-4 text-center">Preview</h2>
              <div className="flex justify-center">
                <div
                  ref={memeRef}
                  className="relative overflow-hidden rounded-2xl shadow-2xl"
                  style={{
                    width: '360px',
                    height: '640px',
                    backgroundColor: backgroundColor
                  }}
                >
                  {uploadedImage && (
                    <img
                      src={uploadedImage}
                      alt="Uploaded"
                      className="absolute inset-0 w-full h-full object-cover opacity-40"
                    />
                  )}
                  
                  <div className="relative z-10 h-full flex flex-col justify-between p-8">
                    {/* Top Text */}
                    <div className="text-center">
                      <div
                        className="font-black uppercase tracking-tight leading-tight"
                        style={{
                          fontSize: `${fontSize}px`,
                          color: textColor,
                          textShadow: '3px 3px 6px rgba(0,0,0,0.8), -1px -1px 0 rgba(0,0,0,0.5)',
                          WebkitTextStroke: '1px rgba(0,0,0,0.5)'
                        }}
                      >
                        {topText}
                      </div>
                    </div>

                    {/* Center Emoji */}
                    <div className="text-center text-8xl">
                      {selectedTemplate.emoji}
                    </div>

                    {/* Bottom Text */}
                    <div className="text-center">
                      <div
                        className="font-bold leading-tight whitespace-pre-line"
                        style={{
                          fontSize: `${fontSize * 0.75}px`,
                          color: textColor,
                          textShadow: '2px 2px 4px rgba(0,0,0,0.8), -1px -1px 0 rgba(0,0,0,0.5)'
                        }}
                      >
                        {bottomText}
                      </div>
                      
                      {/* Valasys Media UAE Branding */}
                      <div className="mt-6 pt-4 border-t-2 border-white/30">
                        <div
                          className="font-black text-2xl"
                          style={{
                            color: selectedTemplate.accentColor,
                            textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
                          }}
                        >
                          VALASYS MEDIA UAE
                        </div>
                        <div className="text-sm font-semibold text-white/90 mt-1">
                          Your Digital Marketing Partner
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-center text-white/70 mt-4 text-sm">
                Instagram Story Size: 1080 x 1920px
              </p>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-white/60 text-sm">
          <p>Create engaging digital marketing memes to showcase smart ad strategies</p>
          <p className="mt-2">Perfect for Instagram Stories, Facebook Stories, and social media marketing</p>
        </div>
      </div>
    </div>
  )
}

export default App
