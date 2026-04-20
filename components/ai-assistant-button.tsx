"use client"

import { useState, useRef, useEffect } from "react"
import { X, Send, Sparkles, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { properties } from "@/lib/properties"
import Link from "next/link"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  properties?: typeof properties
}

function generateResponse(query: string): { content: string; properties?: typeof properties } {
  const lowerQuery = query.toLowerCase()
  
  const cityMatch = ["dushanbe", "khujand", "pamir", "khorog", "iskanderkul"].find(city => 
    lowerQuery.includes(city)
  )
  
  const isCheap = lowerQuery.includes("cheap") || lowerQuery.includes("budget") || lowerQuery.includes("affordable")
  const isLuxury = lowerQuery.includes("luxury") || lowerQuery.includes("expensive") || lowerQuery.includes("premium")
  
  const wantsApartment = lowerQuery.includes("apartment") || lowerQuery.includes("flat") || lowerQuery.includes("loft")
  const wantsHomestay = lowerQuery.includes("homestay") || lowerQuery.includes("local") || lowerQuery.includes("authentic")
  const wantsYurt = lowerQuery.includes("yurt") || lowerQuery.includes("camping") || lowerQuery.includes("glamping")
  const wantsHotel = lowerQuery.includes("hotel") || lowerQuery.includes("suite")
  
  let filtered = [...properties]
  
  if (cityMatch) {
    const cityName = cityMatch === "khorog" || cityMatch === "iskanderkul" ? "Pamir" : 
      cityMatch.charAt(0).toUpperCase() + cityMatch.slice(1)
    filtered = filtered.filter(p => p.location.toLowerCase() === cityName.toLowerCase())
  }
  
  if (isCheap) {
    filtered = filtered.filter(p => p.price <= 50).sort((a, b) => a.price - b.price)
  } else if (isLuxury) {
    filtered = filtered.filter(p => p.price >= 70).sort((a, b) => b.price - a.price)
  }
  
  if (wantsApartment) {
    filtered = filtered.filter(p => p.type.toLowerCase().includes("apartment") || p.type.toLowerCase().includes("loft"))
  } else if (wantsHomestay) {
    filtered = filtered.filter(p => p.type.toLowerCase().includes("homestay") || p.type.toLowerCase().includes("guesthouse"))
  } else if (wantsYurt) {
    filtered = filtered.filter(p => p.type.toLowerCase().includes("yurt"))
  } else if (wantsHotel) {
    filtered = filtered.filter(p => p.type.toLowerCase().includes("hotel"))
  }
  
  if (filtered.length === 0) {
    return {
      content: "I couldn't find exact matches, but here are some great alternatives:",
      properties: properties.slice(0, 3)
    }
  }
  
  const resultProperties = filtered.slice(0, 3)
  
  let responseText = ""
  if (isCheap && cityMatch) {
    responseText = `Here are affordable stays in ${cityMatch.charAt(0).toUpperCase() + cityMatch.slice(1)}:`
  } else if (isCheap) {
    responseText = "Here are the best budget-friendly options:"
  } else if (isLuxury) {
    responseText = "For a premium experience, I recommend:"
  } else if (cityMatch) {
    responseText = `Top stays in ${cityMatch.charAt(0).toUpperCase() + cityMatch.slice(1)}:`
  } else if (wantsYurt) {
    responseText = "For a unique glamping experience:"
  } else {
    responseText = "Here are my top recommendations:"
  }
  
  return {
    content: responseText,
    properties: resultProperties
  }
}

export function AiAssistantButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [inputValue, setInputValue] = useState("")
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hi! I'm your Tajikistan travel assistant. Try asking \"Find cheap apartment in Dushanbe\" or \"Show me luxury stays\"."
    }
  ])
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus()
    }
  }, [isOpen])

  const handleSend = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue.trim()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    setTimeout(() => {
      const response = generateResponse(userMessage.content)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response.content,
        properties: response.properties
      }
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 600)
  }

  const handleSuggestion = (suggestion: string) => {
    setInputValue(suggestion)
    inputRef.current?.focus()
  }

  return (
    <>
      {/* Chat Window */}
      <div
        className={cn(
          "fixed bottom-20 right-4 z-50 w-[calc(100vw-32px)] transition-all duration-300 sm:right-6 sm:w-96",
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        <div className="flex h-[480px] flex-col overflow-hidden rounded-2xl border border-border/60 bg-card shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between bg-foreground px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                <Sparkles className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-card">Safarify AI</h3>
                <p className="text-xs text-card/60">Travel assistant</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="flex h-7 w-7 items-center justify-center rounded-full text-card/70 transition-colors hover:bg-card/10 hover:text-card"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto bg-muted/30 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={cn("flex gap-2.5", message.role === "user" && "justify-end")}>
                  {message.role === "assistant" && (
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-foreground">
                      <Sparkles className="h-3.5 w-3.5 text-card" />
                    </div>
                  )}
                  <div className={cn(
                    "max-w-[85%] space-y-2",
                    message.role === "user" && "order-first"
                  )}>
                    <div className={cn(
                      "rounded-2xl px-3.5 py-2",
                      message.role === "assistant" 
                        ? "rounded-tl-sm bg-card text-foreground shadow-sm" 
                        : "rounded-tr-sm bg-foreground text-card"
                    )}>
                      <p className="text-sm leading-relaxed">{message.content}</p>
                    </div>
                    
                    {message.properties && message.properties.length > 0 && (
                      <div className="space-y-1.5">
                        {message.properties.map((property) => (
                          <Link
                            key={property.id}
                            href={`/property/${property.id}`}
                            onClick={() => setIsOpen(false)}
                            className="flex gap-2.5 rounded-xl bg-card p-2 shadow-sm transition-shadow hover:shadow-md"
                          >
                            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                              <img
                                src={property.images[0]}
                                alt={property.name}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="flex flex-1 flex-col justify-center overflow-hidden">
                              <p className="truncate text-sm font-medium text-foreground">{property.name}</p>
                              <p className="text-xs text-muted-foreground">{property.location}</p>
                              <p className="mt-0.5 text-xs">
                                <span className="font-semibold text-foreground">${property.price}</span>
                                <span className="text-muted-foreground"> · </span>
                                <span className="text-muted-foreground">{property.rating.toFixed(1)}</span>
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                  {message.role === "user" && (
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary">
                      <User className="h-3.5 w-3.5 text-primary-foreground" />
                    </div>
                  )}
                </div>
              ))}
              
              {isTyping && (
                <div className="flex gap-2.5">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-foreground">
                    <Sparkles className="h-3.5 w-3.5 text-card" />
                  </div>
                  <div className="rounded-2xl rounded-tl-sm bg-card px-4 py-2.5 shadow-sm">
                    <div className="flex gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/50" style={{ animationDelay: "0ms" }} />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/50" style={{ animationDelay: "150ms" }} />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/50" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}

              {messages.length === 1 && (
                <div className="space-y-2 pl-9">
                  <p className="text-xs text-muted-foreground">Quick searches:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "Cheap in Dushanbe",
                      "Luxury stays",
                      "Yurt camping",
                    ].map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => handleSuggestion(suggestion)}
                        className="rounded-full border border-border/60 bg-card px-2.5 py-1 text-xs text-foreground transition-colors hover:bg-muted"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input */}
          <div className="border-t border-border/60 bg-card p-3">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about stays..."
                className="flex-1 rounded-full bg-muted/50 px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:bg-muted focus:outline-none"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSend()
                  }
                }}
              />
              <Button
                size="icon"
                onClick={handleSend}
                disabled={!inputValue.trim() || isTyping}
                className="h-9 w-9 rounded-full bg-foreground text-card hover:bg-foreground/90 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-5 right-4 z-50 flex items-center gap-2 rounded-full bg-foreground px-4 py-3 text-card shadow-xl transition-all hover:shadow-2xl sm:right-6",
          isOpen && "scale-95"
        )}
      >
        {isOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            <span className="text-sm font-medium">Ask AI</span>
          </>
        )}
      </button>
    </>
  )
}
