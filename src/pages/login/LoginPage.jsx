import React from 'react';
import { Button, Checkbox, Form, Input } from 'antd';
import './loginpage.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const LoginPage = () => {
  const navigate = useNavigate();

  const onFinish = async values => {
    console.log('Success:', values);
  
    try{
      let {data} = await axios.post("https://v1.turbotravel.uz/api/auth/signin", values)
      const token = data.data.tokens.accessToken.token;
      localStorage.setItem("token", token)
      navigate("/countries")
      toast.success("Sign in successful")
    }catch(err){
      console.log(err);
      toast.error("error")
    }
  };
  const onFinishFailed = errorInfo => {
    console.log('Failed:', errorInfo);
  };

  return(
  <div className='form'>
    <Form
    layout='vertical'
    name="basic"
    labelCol={{ span: 32}}
    wrapperCol={{ span: 32 }}
    style={{ maxWidth: 600, width:"100%", background:"white" }}
    initialValues={{ remember: true }}
    onFinish={onFinish}
    onFinishFailed={onFinishFailed}
    autoComplete="off"
  >
    <div className='content-box'>
      <h1>Welcome back</h1>
      <p>Sign in to your account</p>
    </div>

    <Form.Item
      name="phone_number"
      rules={[{ required: true, message: 'Please input your username!' }]}
    >
      <Input />
    </Form.Item>

    <Form.Item
      name="password"
      rules={[{ required: true, message: 'Please input your password!', placeholder:"Password" }]}
    >
      <Input.Password />
    </Form.Item>

    <Form.Item label={null}>
      <Button type="primary" htmlType="submit">
        Log in
      </Button>
    </Form.Item>
  </Form>
  </div>
)};
export default LoginPage;