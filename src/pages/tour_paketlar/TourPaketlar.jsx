import React, { useEffect, useState } from 'react';
import { Button, Flex, Input, Modal, Space, Table, Tag, Form } from 'antd';
import axios from 'axios';


const TourPaketlar = () => {
  const [subtours, setSubTours] = useState([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = () => {
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  async function getSubTours() {
    try{
      let res = await axios.get(`https://v1.turbotravel.uz/api/subtours`)
      setSubTours(res.data.data);
    }catch(err){
      console.log(err);
    }finally{
      setLoading(false)
    }
  }

  useEffect(() => {
    getSubTours()
  }, [])

  const columns = [
    {
      title: "O'zbekcha",
      dataIndex: 'name_uz',
      key: 'name_uz',
    },
    {
      title: 'English',
      dataIndex: 'name_en',
      key: 'name_en',
    },
    {
      title: 'Russia',
      dataIndex: 'name_ru',
      key: 'name_ru',
    },
    {
      title: 'Turkish',
      dataIndex: 'name_tr',
      key: 'name_tr',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button danger>Delete</Button>
      ),
    },
  ];
  

  const onFinish =async(values) => {
    let token = localStorage.getItem("token")
    try{
      await axios.post(`https://v1.turbotravel.uz/api/subtours`, values, {
        headers:{
          "Authorization": `Bearer${token}`
        }
      })
    }catch(err){
      console.log(err);
    }
  };
  const onFinishFailed = errorInfo => {
    console.log('Failed:', errorInfo);
  };
  return(<> 
   <Button style={{marginBottom:"20px"}} type="primary" onClick={showModal}>
        Add Countries
    </Button>
    <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={
          []
        }
      >
        <Form
          form={form}
          name="basic"
          layout="vertical"
          labelCol={{ span: 32 }}
          wrapperCol={{ span: 32 }}
          style={{ maxWidth: 600 }}
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item
            label="O'zbekcha"
            name="name_uz"
            rules={[{ required: true, message: 'Input your country' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="English"
            name="name_en"
            rules={[{ required: true, message: 'Input your country' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Russia"
            name="name_ru"
            rules={[{ required: true, message: 'Input your country' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Turkish"
            name="name_tr"
            rules={[{ required: true, message: 'Input your country' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Text Tr"
            name="text_tr"
            rules={[{ required: true, message: 'Input your country' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Text Uz"
            name="text_uz"
            rules={[{ required: true, message: 'Input your country' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Text En"
            name="text_en"
            rules={[{ required: true, message: 'Input your country' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Text Ru"
            name="text_ru"
            rules={[{ required: true, message: 'Input your country' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            type="file"
            style={{width:"100%"}}
            label="Add picture"
            name="images"
            rules={[{ required: true, message: 'add your image' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item label={null}>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    <Table
    rowKey="id"
    columns={columns}
    dataSource={subtours}
    loading={loading}/>
  </>
  )
;
}
export default TourPaketlar;