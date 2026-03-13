-- Função RPC para verificar se um email existe no sistema
-- Esta função permite verificar se um email está cadastrado sem expor informações sensíveis
CREATE OR REPLACE FUNCTION public.check_email_exists(email_to_check TEXT)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  email_exists BOOLEAN;
BEGIN
  -- Verifica se o email existe na tabela auth.users
  SELECT EXISTS(
    SELECT 1 
    FROM auth.users 
    WHERE email = email_to_check
  ) INTO email_exists;
  
  RETURN email_exists;
END;
$$;

-- Permitir que usuários anônimos possam executar esta função (necessário para recuperação de senha)
GRANT EXECUTE ON FUNCTION public.check_email_exists(TEXT) TO anon;
GRANT EXECUTE ON FUNCTION public.check_email_exists(TEXT) TO authenticated;
