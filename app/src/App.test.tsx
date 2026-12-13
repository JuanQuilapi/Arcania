import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'

afterEach(cleanup)

describe('Lección del Loco', () => {
  it('inicia un cuestionario con la imagen de la carta y su atribución', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: /comenzar la lección/i }))

    expect(screen.getByRole('heading', { name: /el loco/i })).toBeTruthy()
    expect(screen.getByRole('img', { name: /el loco.*pamela colman smith/i })).toBeTruthy()
    expect(screen.getByRole('link', { name: /etiqueta de dominio público 1\.0 universal/i })).toBeTruthy()
    expect(screen.getAllByRole('button', { name: /^[a-c]\./i })).toHaveLength(3)
  })

  it('ofrece comentarios con fuentes, avanza por la lección y permite reiniciarla', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /comenzar la lección/i }))

    fireEvent.click(screen.getByRole('button', { name: /a\. un viaje hacia lo desconocido/i }))
    expect(screen.getByRole('status').textContent).toMatch(/correcto/i)
    expect(screen.getByText(/espíritu en busca de experiencia/i)).toBeTruthy()
    expect(screen.getByRole('link', { name: /consultar la fuente original: A\. E\. Waite, La clave pictórica del tarot, parte II/i })).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /siguiente/i }))
    expect(screen.getByText(/pregunta 2 de 5/i)).toBeTruthy()

    for (let index = 1; index < 5; index += 1) {
      fireEvent.click(screen.getAllByRole('button', { name: /^[a-c]\./i })[0])
      fireEvent.click(screen.getByRole('button', { name: /siguiente/i }))
    }

    expect(screen.getByText(/lección completada/i)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /volver a empezar/i }))
    expect(screen.getByRole('heading', { name: /el loco/i })).toBeTruthy()
    expect(screen.getByText(/pregunta 1 de 5/i)).toBeTruthy()
  })
})
