import ProdutoService from "../service/ProdutoService"

export default class ProdutoViewModel {

  constructor() {
    this.service = new ProdutoService()
  }

  adicionarProduto(nome) {
    return this.service.adicionar(nome)
  }

  obterProdutos() {
    return this.service.listar()
  }
  
  removerProduto(id) {
  this.service.remover(id)
}

}