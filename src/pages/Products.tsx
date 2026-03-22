import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQuery } from '@apollo/client/react';
import { useNavigate } from 'react-router-dom';
import {
  CREATE_PRODUCT_MUTATION,
  DELETE_PRODUCT_MUTATION,
  PRODUCTS_QUERY,
  UPDATE_PRODUCT_MUTATION,
} from '../graphql/products';

type Product = {
  id: string;
  name: string;
  price: number;
  description?: string | null;
  createdAt: string;
};

type ProductsResponse = {
  products: Product[];
};

type ProductForm = {
  name: string;
  price: number;
  description?: string;
};

type CreateProductResponse = {
  createProduct: Product;
};

type CreateProductVars = {
  data: {
    name: string;
    price: number;
    description?: string;
  };
};

type UpdateProductResponse = {
  updateProduct: Product;
};

type UpdateProductVars = {
  data: {
    id: string;
    name?: string;
    price?: number;
    description?: string;
  };
};

type DeleteProductResponse = {
  deleteProduct: Product;
};

type DeleteProductVars = {
  id: string;
};

export default function Products() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      navigate('/');
    }
  }, [token, navigate]);

  const { data, loading, error, refetch } = useQuery<ProductsResponse>(PRODUCTS_QUERY);

  const [createProduct, { loading: creating }] = useMutation<
    CreateProductResponse,
    CreateProductVars
  >(CREATE_PRODUCT_MUTATION);

  const [updateProduct, { loading: updating }] = useMutation<
    UpdateProductResponse,
    UpdateProductVars
  >(UPDATE_PRODUCT_MUTATION);

  const [deleteProduct, { loading: deleting }] = useMutation<
    DeleteProductResponse,
    DeleteProductVars
  >(DELETE_PRODUCT_MUTATION);

  const { register, handleSubmit, reset, setValue } = useForm<ProductForm>({
    defaultValues: {
      name: '',
      price: 0,
      description: '',
    },
  });

  const products = useMemo(() => data?.products ?? [], [data]);

  const onSubmit = async (values: ProductForm) => {
    const payload = {
      name: values.name.trim(),
      price: Number(values.price),
      description: values.description?.trim() || undefined,
    };

    if (editingId) {
      await updateProduct({
        variables: {
          data: {
            id: editingId,
            ...payload,
          },
        },
      });
    } else {
      await createProduct({
        variables: {
          data: payload,
        },
      });
    }

    await refetch();
    setEditingId(null);
    reset({ name: '', price: 0, description: '' });
  };

  const onEdit = (product: Product) => {
    setEditingId(product.id);
    setValue('name', product.name);
    setValue('price', product.price);
    setValue('description', product.description ?? '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onCancelEdit = () => {
    setEditingId(null);
    reset({ name: '', price: 0, description: '' });
  };

  const onDelete = async (id: string) => {
    const ok = confirm('Tem certeza que deseja excluir este produto?');
    if (!ok) return;

    await deleteProduct({ variables: { id } });
    await refetch();
  };

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  if (loading) return <div className="page-center">Carregando produtos...</div>;
  if (error) return <div className="page-center">Erro ao carregar produtos.</div>;

  return (
    <div className="products-page">
      <div className="products-shell">
        <header className="topbar">
          <div>
            <p className="badge">Painel de Produtos</p>
            <h1>Gerenciar produtos</h1>
            <p>Crie, edite e remova itens da sua base.</p>
          </div>

          <button className="secondary-button" onClick={logout}>
            Sair
          </button>
        </header>

        <div className="products-grid">
          <section className="card">
            <div className="section-header">
              <h2>{editingId ? 'Editar produto' : 'Novo produto'}</h2>
              {editingId && (
                <button className="ghost-button" onClick={onCancelEdit}>
                  Cancelar edição
                </button>
              )}
            </div>

            <form className="form" onSubmit={handleSubmit(onSubmit)}>
              <div className="field">
                <label>Nome</label>
                <input placeholder="Nome do produto" {...register('name', { required: true })} />
              </div>

              <div className="field">
                <label>Preço</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  {...register('price', { valueAsNumber: true, required: true })}
                />
              </div>

              <div className="field">
                <label>Descrição</label>
                <textarea
                  rows={4}
                  placeholder="Descrição opcional"
                  {...register('description')}
                />
              </div>

              <button className="primary-button" type="submit" disabled={creating || updating}>
                {editingId
                  ? updating
                    ? 'Salvando...'
                    : 'Salvar alterações'
                  : creating
                    ? 'Criando...'
                    : 'Criar produto'}
              </button>
            </form>
          </section>

          <section className="card">
            <div className="section-header">
              <h2>Produtos cadastrados</h2>
              <span className="count">{products.length} itens</span>
            </div>

            <div className="product-list">
              {products.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-main">
                    <h3>{product.name}</h3>
                    <p className="price">R$ {Number(product.price).toFixed(2)}</p>
                    {product.description && <p className="muted">{product.description}</p>}
                    <small className="muted">
                      Criado em {new Date(product.createdAt).toLocaleString()}
                    </small>
                  </div>

                  <div className="actions">
                    <button className="secondary-button" onClick={() => onEdit(product)}>
                      Editar
                    </button>
                    <button
                      className="danger-button"
                      onClick={() => onDelete(product.id)}
                      disabled={deleting}
                    >
                      Excluir
                    </button>
                  </div>
                </article>
              ))}

              {products.length === 0 && <p className="muted">Nenhum produto cadastrado.</p>}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}