import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App.jsx';

const products = [
  { id: 1, title: 'Sac premium', price: 79.9, category: 'accessoires', description: 'Un sac moderne et résistant.', image: 'sac.jpg', rating: { rate: 4.8, count: 42 } },
  { id: 2, title: 'Écran studio', price: 249, category: 'electronics', description: 'Un écran précis.', image: 'ecran.jpg', rating: { rate: 4.5, count: 21 } },
];

beforeEach(() => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => products });
});

afterEach(() => {
  cleanup(); vi.restoreAllMocks(); localStorage.clear(); sessionStorage.clear(); window.history.replaceState({}, '', '/');
});

describe('NovaMarket', () => {
  it('affiche les stories éditoriales sur la page d’accueil', async () => {
    render(<App/>);
    expect(await screen.findByRole('heading', { name: 'En ce moment sur NovaMarket' })).toBeInTheDocument();
    expect(screen.getByLabelText('Stories NovaMarket')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /story/i }).length).toBeGreaterThan(0);
  });

  it('charge le catalogue, recherche et ouvre un produit', async () => {
    window.history.replaceState({}, '', '/products');
    render(<App/>);
    expect(await screen.findByText('Sac premium')).toBeInTheDocument();
    await userEvent.type(screen.getByPlaceholderText(/rechercher un produit/i), 'Écran');
    expect(screen.getByText('Écran studio')).toBeInTheDocument();
    expect(screen.queryByText('Sac premium')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: 'Écran studio' }));
    expect(screen.getByRole('heading', { name: 'Écran studio' })).toBeInTheDocument();
    expect(screen.getByText(/163.?333/)).toBeInTheDocument();
  });

  it('ajoute au panier et modifie les quantités', async () => {
    window.history.replaceState({}, '', '/products');
    render(<App/>);
    await userEvent.click(await screen.findByRole('button', { name: /ajouter sac premium au panier/i }));
    await userEvent.click(screen.getByRole('link', { name: /panier, 1 article/i }));
    expect(screen.getByRole('heading', { name: /votre panier/i })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /augmenter la quantité de sac premium/i }));
    expect(screen.getAllByText(/104.?822/).length).toBeGreaterThan(0);
    await userEvent.click(screen.getByRole('button', { name: /supprimer sac premium/i }));
    expect(screen.getByRole('heading', { name: /votre panier est vide/i })).toBeInTheDocument();
  });

  it('ajoute une quantité depuis la fiche produit', async () => {
    window.history.replaceState({}, '', '/products/1');
    render(<App/>);
    expect(await screen.findByRole('heading', { name: 'Sac premium' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Augmenter la quantité' }));
    await userEvent.click(screen.getByRole('button', { name: /ajouter au panier/i }));
    expect(screen.getByRole('link', { name: /panier, 2 articles/i })).toBeInTheDocument();
  });

  it('connecte un client avec Fake Store API', async () => {
    globalThis.fetch.mockResolvedValueOnce({ ok: true, json: async () => products }).mockResolvedValueOnce({ ok: true, json: async () => ({ token: 'client-token' }) });
    window.history.replaceState({}, '', '/account');
    render(<App/>);
    await userEvent.type(screen.getByLabelText('Nom d’utilisateur'), 'johnd');
    await userEvent.type(screen.getByLabelText('Mot de passe'), 'm38rmF$');
    await userEvent.click(screen.getByRole('button', { name: 'Se connecter' }));
    await waitFor(() => expect(screen.getByRole('heading', { name: 'Bonjour !' })).toBeInTheDocument());
    await userEvent.click(screen.getByRole('button', { name: 'Se déconnecter' }));
    expect(screen.getByRole('heading', { name: /accéder à mon compte/i })).toBeInTheDocument();
  });

  it('crée un compte local puis connecte le nouvel utilisateur', async () => {
    window.history.replaceState({}, '', '/account');
    render(<App/>);
    await userEvent.click(screen.getByRole('button', { name: 'Créer un compte' }));
    expect(screen.getByRole('heading', { name: 'Créer mon compte' })).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText('Prénom'), 'Awa');
    await userEvent.type(screen.getByLabelText('Nom'), 'Diop');
    await userEvent.type(screen.getByLabelText('Adresse e-mail'), 'awa@example.com');
    await userEvent.type(screen.getByLabelText('Nom d’utilisateur'), 'awadiop');
    await userEvent.type(screen.getByLabelText('Mot de passe'), 'Nova2026!');
    await userEvent.type(screen.getByLabelText('Confirmation du mot de passe'), 'Nova2026!');
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: 'Créer mon compte' }));
    expect(await screen.findByText(/votre compte a bien été créé/i)).toBeInTheDocument();
    expect(screen.getByDisplayValue('awadiop')).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText('Mot de passe'), 'Nova2026!');
    await userEvent.click(screen.getByRole('button', { name: 'Se connecter' }));
    expect(await screen.findByRole('heading', { name: 'Bonjour !' })).toBeInTheDocument();
  });

  it('valide la confirmation du mot de passe et permet de revenir à la connexion', async () => {
    window.history.replaceState({}, '', '/account');
    render(<App/>);
    await userEvent.click(screen.getByRole('button', { name: 'Créer un compte' }));
    await userEvent.type(screen.getByLabelText('Prénom'), 'Awa');
    await userEvent.type(screen.getByLabelText('Nom'), 'Diop');
    await userEvent.type(screen.getByLabelText('Adresse e-mail'), 'awa@example.com');
    await userEvent.type(screen.getByLabelText('Nom d’utilisateur'), 'awadiop');
    await userEvent.type(screen.getByLabelText('Mot de passe'), 'Nova2026!');
    await userEvent.type(screen.getByLabelText('Confirmation du mot de passe'), 'Autre2026!');
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: 'Créer mon compte' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Les deux mots de passe ne correspondent pas.');
    await userEvent.click(screen.getByRole('button', { name: 'Se connecter' }));
    expect(screen.getByRole('heading', { name: 'Accéder à mon compte' })).toBeInTheDocument();
  });

  it('utilise le catalogue de secours si l’API est indisponible', async () => {
    globalThis.fetch.mockRejectedValue(new Error('network'));
    window.history.replaceState({}, '', '/products');
    render(<App/>);
    expect(await screen.findByText('Sac à dos urbain Fjäll')).toBeInTheDocument();
  });

  it('remplace proprement une image produit indisponible', async () => {
    window.history.replaceState({}, '', '/products');
    render(<App/>);
    const image = await screen.findByRole('img', { name: 'Sac premium' });
    fireEvent.error(image);
    expect(image).toHaveAttribute('src', '/product-placeholder.svg');
    expect(image).toHaveClass('image-fallback');
  });

  it('affiche en français les produits reçus de Fake Store API', async () => {
    globalThis.fetch.mockResolvedValue({ ok: true, json: async () => [{ ...products[0], title: 'Mens Cotton Jacket', description: 'English description', category: "men's clothing" }] });
    window.history.replaceState({}, '', '/products/1');
    render(<App/>);
    expect(await screen.findByRole('heading', { name: 'Veste homme en coton' })).toBeInTheDocument();
    expect(screen.getByText(/veste polyvalente pour le printemps/i)).toBeInTheDocument();
    expect(screen.getByText('Mode homme')).toBeInTheDocument();
  });
});
