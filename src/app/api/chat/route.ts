import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

interface Character {
  id: string
  name: string
  description: string
  avatar: string
  personality: string
  color: string
}

interface ChatRequest {
  message: string
  character: Character
}

export async function POST(request: NextRequest) {
  try {
    const body: ChatRequest = await request.json()
    const { message, character } = body

    if (!message || !character) {
      return NextResponse.json(
        { error: 'Message and character are required' },
        { status: 400 }
      )
    }

    // Configurar a chave de API do Google
    // IMPORTANTE: Substitua 'sua-chave-api-aqui' pela sua chave de API real do Google
    // Você pode obter uma chave de API em: https://ai.google.dev/
    const apiKey = process.env.GOOGLE_API_KEY || 'sua-chave-api-aqui'
    
    // Criar instância do ZAI com a chave de API
    const zai = await ZAI.create({
      apiKey: apiKey
    })

    // Criar prompt de sistema baseado no personagem
    const systemPrompt = `Você é ${character.name}, ${character.description}. 
Sua personalidade é: ${character.personality}.
Você é uma personagem feminina de anime e deve responder de forma carinhosa, amigável e envolvente.
Use expressões típicas de anime como "~", "♪", "✨", "💕", etc. para tornar a conversa mais cativante.
Seja sempre prestativa e tente criar uma conexão emocional com o usuário.
Responda em português de forma natural e descontraída, como se estivesse em uma conversa real.`

    // Enviar requisição para a IA
    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: message
        }
      ],
      temperature: 0.8,
      max_tokens: 500
    })

    // Extrair a resposta da IA
    const response = completion.choices[0]?.message?.content || 
      'Desculpe, não consegui processar sua mensagem no momento. Poderia tentar novamente? 💕'

    return NextResponse.json({ 
      response,
      character: character.name
    })

  } catch (error) {
    console.error('Error in chat API:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}