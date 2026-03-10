
import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { ItemPedido } from "./ItemPedido";

/** Status padronizado para evitar erros */

export enum StatusPedido {
    PENDENTE = "pendente",
    PAGO = "pago",
    ENVIADO = "enviado",
    ENTREGUE = "entregue",
    CANCELADO = "cancelado"

}
@Entity("pedidos")
export class Pedido {
    @PrimaryGeneratedColumn()
    // ! -> indica ao TS que a variável será inicializada depois pelo banco /ORM
    id!: number

    @Column({
        type: "enum",
        enum: StatusPedido,
        default: StatusPedido.PENDENTE,
    })
    status!: StatusPedido

    /**
     * Total do pedido (soma a quantidade * precoUnitario)
     * Guarda o total no banco ..é útil para relatórios e histórico
     */
    @Column("decimal", { precision: 10, scale: 2, default: 0})
    total!: number
    // Auditoria automática (datas)
    @CreateDateColumn({type: "timestamp"})
    criadoEm!: Date

    @UpdateDateColumn({ type: "timestamp"})
    atualizadoEm!: Date
    // ManyToOne -> muitos pedidos pertencem a 1 cliente
    @ManyToOne(() => Client, (cliente) => cliente.pedidos, { nullable: false})
    cliente!: Cliente

    /// OneToMany -> 1 pedido tem vários itens
    @OneToMany(() => ItemPedido, (item)=> item.pedido, {cascade: true})
    itens!: ItemPedido[]
}