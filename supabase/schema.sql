-- ============================================================
-- History.com — Schema do Supabase
-- Aplique este script no Dashboard → SQL Editor do seu projeto.
-- ============================================================

-- ------------------------------------------------------------
-- 1) TABELA DE CONTEÚDO
--    Espelha o shape de { id, nome, periodo, imagem, descricao }.
-- ------------------------------------------------------------
create table if not exists public.content (
  id         bigint generated always as identity primary key,
  nome       text          not null,
  periodo    text          not null,
  imagem     text          not null,
  descricao  text          not null,
  created_at timestamptz   not null default now()
);

alter table public.content enable row level security;

-- Leitura pública (a chave anon pode SELECT — necessário para o app)
create policy "content_select_public"
  on public.content for select
  using (true);

-- Escritas apenas para usuários autenticados (defesa em profundidade)
create policy "content_insert_auth"
  on public.content for insert
  with check (auth.role() = 'authenticated');

create policy "content_update_auth"
  on public.content for update
  using (auth.role() = 'authenticated');

create policy "content_delete_auth"
  on public.content for delete
  using (auth.role() = 'authenticated');

-- ------------------------------------------------------------
-- 2) SEED (conteúdo do antigo db.json, com descrições corrigidas)
-- ------------------------------------------------------------
insert into public.content (nome, periodo, imagem, descricao) values
('Revolução Francesa', '1789-1799', 'https://blogdaboitempo.com.br/wp-content/uploads/2015/03/15-03-03-lincoln-secco-esquerda-mulher2.jpg', 'A Revolução Francesa foi um período de grande mudança política e social na França, marcado pela queda da monarquia absoluta e a ascensão da República.'),
('Império Romano', '27 a.C. - 476 d.C.', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMlstVpKmS2zQsdtxrZTaM8dINBS7j9Y_jiA&s', 'O Império Romano foi um dos maiores impérios da história, abrangendo grande parte da Europa, África e Ásia.'),
('Renascimento', 'Século XIV - Século XVII', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNbmWirTpN_Pp3WTPPRqFqvSJaqnnHUyNsNQ&s', 'O Renascimento foi um movimento cultural e artístico que ocorreu na Europa entre os séculos XIV e XVII.'),
('Guerra Civil Americana', '1861-1865', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Battle_of_Gettysburg%2C_by_Kurz_and_Allison.jpg/800px-Battle_of_Gettysburg%2C_by_Kurz_and_Allison.jpg', 'A Guerra Civil Americana foi um conflito armado entre os estados do Norte (União) e do Sul (Confederação).'),
('Revolução Industrial', 'Século XVIII - Século XIX', 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Spinning_jenny.jpg/800px-Spinning_jenny.jpg', 'Período de grande mudança econômica e tecnológica marcado pela introdução de máquinas e fábricas.'),
('Império Mongol', '1206-1368', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Mongol_Empire_%281303%29.png/800px-Mongol_Empire_%281303%29.png', 'Um dos maiores impérios da história, fundado por Gengis Khan em 1206.'),
('Grécia Antiga', 'Século VIII a.C. - Século IV a.C.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Acropolis_of_Athens_8076_-_Retouched.jpg/800px-Acropolis_of_Athens_8076_-_Retouched.jpg', 'Civilização que floresceu na Grécia e contribuiu para a filosofia, arte, ciência e política.'),
('Revolução Russa', '1917', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Storming_of_the_Winter_Palace.jpg/800px-Storming_of_the_Winter_Palace.jpg', 'Queda do regime czarista e ascensão do comunismo, de fevereiro a outubro de 1917.'),
('Império Inca', '1438-1533', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Machu_Picchu%2C_Peru.jpg/800px-Machu_Picchu%2C_Peru.jpg', 'Civilização pré-colombiana que floresceu na América do Sul.'),
('Segunda Guerra Mundial', '1939-1945', 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/VE_Day.jpg/800px-VE_Day.jpg', 'Conflito global que resultou na vitória dos Aliados e levou à formação da ONU.'),
('Primeira Guerra Mundial', '1914-1918', 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/VE_Day.jpg/800px-VE_Day.jpg', 'Primeiro grande conflito global, travado entre as Tríplices Aliança e Entente.'),
('Guerra Fria', '1945-1991', 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/VE_Day.jpg/800px-VE_Day.jpg', 'Confronto ideológico e geopolítico entre EUA e União Soviética após a Segunda Guerra.');

-- ------------------------------------------------------------
-- 3) STORAGE — bucket público para as imagens de slides/conteúdo
--    Nome: history-images  (sem token/expiração nos URLs)
-- ------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('history-images', 'history-images', true)
on conflict (id) do update set public = true;

create policy "public_read_history_images"
  on storage.objects for select
  using (bucket_id = 'history-images');