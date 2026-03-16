import Produto from "../model/Produto"

export default class ProdutoService {

  constructor() {
    this.produtos = []
    this.id = 1
  }

  adicionar(nome) {
    if (nome.trim().length < 3) {
      return false
    }

    const existe = this.produtos.some(
      p => p.nome.toLowerCase() === nome.toLowerCase()
    )

    if (existe) {
      return false
    }

    const produto = new Produto(this.id++, nome)
    this.produtos.push(produto)

    return true
  }

  listar() {
    return this.produtos
  }

  remover(id) {
    this.produtos = this.produtos.filter(p => p.id !== id)
  }

}