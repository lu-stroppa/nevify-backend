// backend/src/controllers/authController.js
import { User } from "../models/User.js";
import { Favorite } from "../models/Favorite.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

// ---------------- REGISTRO ----------------
export const registerUser = async (req, res) => {
  try {
    const { full_name, username, birth, email, password } = req.body;

    // Validar campos obrigatórios
    if (!full_name || !username || !birth || !email || !password) {
      return res.status(400).json({ message: "Todos os campos são obrigatórios" });
    }

    // Checar se username ou email já existem
    const existingUser = await User.findOne({ where: { username } });
    if (existingUser) {
      return res.status(400).json({ message: "Nome de usuário já está em uso" });
    }

    const existingEmail = await User.findOne({ where: { email } });
    if (existingEmail) {
      return res.status(400).json({ message: "E-mail já cadastrado" });
    }

    // Verificar idade mínima 13 anos
    const birthDate = new Date(birth);
    const ageDifMs = Date.now() - birthDate.getTime();
    const ageDate = new Date(ageDifMs);
    const age = Math.abs(ageDate.getUTCFullYear() - 1970);
    if (age < 13) {
      return res.status(400).json({ field: "birth", message: "Você deve ter no mínimo 13 anos" });
    }

    // Criar hash da senha
    const hashedPassword = await bcrypt.hash(password, 10);

    // Criar usuário
    const user = await User.create({
      full_name,
      username,
      birth,
      email,
      password: hashedPassword
    });

    res.status(201).json({ message: "Usuário registrado com sucesso" });
  } catch (err) {
    console.error("Erro ao registrar usuário:", err);
    res.status(500).json({ message: "Erro ao registrar usuário" });
  }
};

// ---------------- LOGIN ----------------
export const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validar campos
    if (!username || !password) {
      return res.status(400).json({ message: "Username e senha são obrigatórios" });
    }

    // Buscar usuário pelo username
    const user = await User.findOne({ where: { username } });
    if (!user) {
      return res.status(400).json({ message: "Usuário ou senha incorretos" });
    }

    // Comparar senha
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Usuário ou senha incorretos" });
    }

    // Gerar token JWT
    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ token });
  } catch (err) {
    console.error("Erro ao fazer login:", err);
    res.status(500).json({ message: "Erro ao fazer login" });
  }
};

// ---------------- ALTERAR USERNAME ----------------
export const changeUsername = async (req, res) => {
  try {
    const { username } = req.body;
    const userId = req.user.id;

    if (!username) return res.status(400).json({ message: 'Username é obrigatório' });

    const existing = await User.findOne({ where: { username } });
    if (existing) return res.status(400).json({ message: 'Username já em uso' });

    await User.update({ username }, { where: { id: userId } });
    res.json({ message: 'Username alterado com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erro ao alterar username' });
  }
};

// ---------------- ALTERAR SENHA ----------------
export const changePassword = async (req, res) => {
  try {
    const { password } = req.body;
    const userId = req.user.id;

    if (!password) return res.status(400).json({ message: 'Senha é obrigatória' });

    const hashed = await bcrypt.hash(password, 10);
    await User.update({ password: hashed }, { where: { id: userId } });

    res.json({ message: 'Senha alterada com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erro ao alterar senha' });
  }
};

// ---------------- LIMPAR FAVORITOS ----------------
export const clearFavorites = async (req, res) => {
  try {
    const userId = req.user.id;
    await Favorite.destroy({ where: { userId } });
    res.json({ message: 'Favoritos limpos com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erro ao limpar favoritos' });
  }
};

// ---------------- EXCLUIR CONTA ----------------
export const deleteUser = async (req, res) => {
  try {
    const userId = req.user.id;

    // Apagar favoritos do usuário
    await Favorite.destroy({ where: { userId } });

    // Apagar usuário
    await User.destroy({ where: { id: userId } });

    res.json({ message: 'Conta excluída com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erro ao excluir conta' });
  }
};