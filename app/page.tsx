"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ChevronRight, Sparkles, Star, Moon, Calendar, MessageCircle, X } from "lucide-react"

const screens = ["gender", "personal-info", "thinking", "preview"] as const
type Screen = (typeof screens)[number]

export default function AstrologyOnboarding() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("gender")
  const [selectedGender, setSelectedGender] = useState<string>("")
  const [fullName, setFullName] = useState("")
  const [birthDate, setBirthDate] = useState("")
  const [isAnimating, setIsAnimating] = useState(false)
  const [showPaywall, setShowPaywall] = useState(false)
  const [selectedPaywallItem, setSelectedPaywallItem] = useState<string>("")

  const nextScreen = () => {
    const currentIndex = screens.indexOf(currentScreen)
    if (currentIndex < screens.length - 1) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentScreen(screens[currentIndex + 1])
        setIsAnimating(false)
      }, 300)
    }
  }

  const canProceedFromGender = selectedGender !== ""
  const canProceedFromPersonal = fullName.trim() !== "" && birthDate !== ""

  useEffect(() => {
    if (currentScreen === "thinking") {
      const timer = setTimeout(() => {
        nextScreen()
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [currentScreen])

  const handlePreviewItemClick = (item: string) => {
    setSelectedPaywallItem(item)
    setShowPaywall(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm mx-auto relative z-10">
        <div
          className={`glass-strong rounded-3xl shadow-xl overflow-hidden transition-all duration-300 ${
            isAnimating ? "scale-95 opacity-50" : "scale-100 opacity-100"
          }`}
        >
          {/* Screen 1: Gender Selection */}
          {currentScreen === "gender" && (
            <div className="p-8 text-center space-y-8 min-h-[600px] flex flex-col justify-center">
              <div className="space-y-4">
                <div className="flex justify-center">
                  <MessageCircle className="w-12 h-12 text-primary" />
                </div>
                <h1 className="text-2xl font-bold text-foreground text-balance">Meet Your AI Astrology Assistant</h1>
                <p className="text-muted-foreground">Choose your gender to get started</p>
              </div>

              <div className="space-y-4 flex-1 flex flex-col justify-center">
                {[
                  { id: "male", emoji: "👨", label: "Male" },
                  { id: "female", emoji: "👩", label: "Female" },
                  { id: "other", emoji: "🌈", label: "Other" },
                ].map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setSelectedGender(option.id)}
                    className={`glass rounded-2xl p-6 transition-all duration-300 hover:scale-105 ${
                      selectedGender === option.id ? "ring-2 ring-primary bg-primary/10 scale-105" : "hover:bg-white/60"
                    }`}
                  >
                    <div className="flex items-center justify-center space-x-4">
                      <span className="text-3xl">{option.emoji}</span>
                      <span className="text-lg font-medium text-foreground">{option.label}</span>
                    </div>
                  </button>
                ))}
              </div>

              <Button
                onClick={nextScreen}
                disabled={!canProceedFromGender}
                className="w-full h-12 text-lg rounded-2xl bg-primary hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground"
              >
                Continue
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          )}

          {/* Screen 2: Personal Info */}
          {currentScreen === "personal-info" && (
            <div className="p-8 space-y-8 min-h-[600px] flex flex-col justify-center">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <Calendar className="w-12 h-12 text-accent" />
                </div>
                <h2 className="text-2xl font-bold text-foreground text-balance">Tell us about yourself</h2>
                <p className="text-muted-foreground">We'll create your personalized cosmic profile</p>
              </div>

              <div className="space-y-6 flex-1 flex flex-col justify-center">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                  <Input
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-12 rounded-2xl border-border"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Date of Birth</label>
                  <div className="relative">
                    <Input
                      type="date"
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      className="h-12 rounded-2xl border-border"
                      max={new Date().toISOString().split("T")[0]}
                    />
                    <Calendar className="absolute right-3 top-3 w-6 h-6 text-muted-foreground pointer-events-none" />
                  </div>
                </div>
              </div>

              <Button
                onClick={nextScreen}
                disabled={!canProceedFromPersonal}
                className="w-full h-12 text-lg rounded-2xl bg-primary hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground"
              >
                Generate My Profile
                <Sparkles className="w-5 h-5 ml-2" />
              </Button>
            </div>
          )}

          {currentScreen === "thinking" && (
            <div className="p-8 text-center space-y-8 min-h-[600px] flex flex-col justify-center">
              <div className="space-y-6">
                <div className="flex justify-center">
                  <div className="relative">
                    <MessageCircle className="w-16 h-16 text-primary animate-pulse" />
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                      <Sparkles className="w-3 h-3 text-white" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-foreground">AI is analyzing your cosmic data...</h2>
                  <div className="flex justify-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full thinking-dots"></div>
                    <div className="w-2 h-2 bg-primary rounded-full thinking-dots"></div>
                    <div className="w-2 h-2 bg-primary rounded-full thinking-dots"></div>
                  </div>
                  <p className="text-muted-foreground">Creating your personalized astrology profile</p>
                </div>

                <div className="space-y-3 text-left max-w-xs mx-auto">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Calculating planetary positions...</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Generating natal chart...</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                    <span>Creating AI avatar...</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Screen 3: Personalized Preview */}
          {currentScreen === "preview" && (
            <div className="p-8 space-y-6 min-h-[600px] flex flex-col relative">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <MessageCircle className="w-12 h-12 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-foreground text-balance">
                  Your AI Astrology Assistant is Ready!
                </h2>
                <p className="text-muted-foreground">Chat with me about anything - here's a preview of what I can do</p>
              </div>

              <div className="flex-1 space-y-4">
                <Card
                  className="bg-card rounded-2xl p-6 text-center border cursor-pointer hover:shadow-lg transition-all"
                  onClick={() => handlePreviewItemClick("avatar")}
                >
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Sparkles className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">Your AI Avatar</h3>
                  <p className="text-sm text-muted-foreground mb-3">Personalized cosmic visualization</p>
                  <p className="text-xs text-primary font-medium">Learn more</p>
                </Card>

                <Card
                  className="bg-card rounded-2xl p-6 border cursor-pointer hover:shadow-lg transition-all"
                  onClick={() => handlePreviewItemClick("chart")}
                >
                  <h3 className="font-bold text-foreground mb-4 flex items-center">
                    <Moon className="w-5 h-5 mr-2 text-accent" />
                    Natal Chart Analysis
                  </h3>
                  <div className="w-full h-32 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-3">
                    <div className="text-center">
                      <Star className="w-8 h-8 text-accent mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Your cosmic blueprint</p>
                    </div>
                  </div>
                  <p className="text-xs text-primary font-medium text-center">Learn more</p>
                </Card>

                <div className="grid grid-cols-2 gap-4">
                  <Card
                    className="bg-card rounded-2xl p-4 border cursor-pointer hover:shadow-lg transition-all"
                    onClick={() => handlePreviewItemClick("love")}
                  >
                    <h4 className="font-medium text-foreground mb-2">💕 Love Insights</h4>
                    <p className="text-sm text-muted-foreground mb-2">Venus alignment suggests...</p>
                    <p className="text-xs text-primary font-medium">Learn more</p>
                  </Card>
                  <Card
                    className="bg-card rounded-2xl p-4 border cursor-pointer hover:shadow-lg transition-all"
                    onClick={() => handlePreviewItemClick("career")}
                  >
                    <h4 className="font-medium text-foreground mb-2">💼 Career Guide</h4>
                    <p className="text-sm text-muted-foreground mb-2">Mercury indicates...</p>
                    <p className="text-xs text-primary font-medium">Learn more</p>
                  </Card>
                </div>

                <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200">
                  <div className="flex items-center space-x-3">
                    <MessageCircle className="w-8 h-8 text-primary" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">Start chatting now!</p>
                      <p className="text-xs text-muted-foreground">
                        Ask me anything about astrology, relationships, or life guidance
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {showPaywall && (
                <div className="absolute inset-0 bg-black/20 backdrop-blur-sm rounded-3xl flex items-center justify-center p-6">
                  <div className="glass-strong rounded-2xl p-8 text-center space-y-6 max-w-sm relative">
                    <button
                      onClick={() => setShowPaywall(false)}
                      className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
                    >
                      <X className="w-5 h-5" />
                    </button>

                    <div className="space-y-2">
                      <MessageCircle className="w-12 h-12 text-primary mx-auto" />
                      <h3 className="text-xl font-bold text-foreground">Unlock Full AI Assistant</h3>
                      <p className="text-muted-foreground">Get unlimited access to your personal astrology chatbot</p>
                    </div>

                    <div className="space-y-4">
                      <div className="text-left space-y-3">
                        {[
                          "💬 Unlimited AI chat conversations",
                          "🔮 Daily personalized predictions",
                          "💫 Complete natal chart analysis",
                          "📱 24/7 astrology guidance",
                        ].map((feature, index) => (
                          <div key={index} className="flex items-center space-x-3">
                            <span className="text-sm text-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="bg-primary/10 rounded-xl p-4">
                        <p className="text-2xl font-bold text-primary">$9.99/month</p>
                        <p className="text-sm text-muted-foreground">3-day free trial</p>
                      </div>

                      <Button className="w-full h-12 text-lg rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground">
                        Start Free Trial
                      </Button>

                      <p className="text-xs text-muted-foreground">Cancel anytime. No commitment.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Progress indicator */}
          <div className="px-8 pb-6">
            <div className="flex space-x-2">
              {screens.map((screen, index) => (
                <div
                  key={screen}
                  className={`h-2 flex-1 rounded-full transition-colors ${
                    screens.indexOf(currentScreen) >= index ? "bg-primary" : "bg-border"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
