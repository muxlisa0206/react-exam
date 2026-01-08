import React, { useEffect, useState } from 'react';
import { Button, Flex, Input, Modal, Space, Table, Tag, Form, Upload } from 'antd';
import axios from 'axios';
import { UploadOutlined } from '@ant-design/icons';
import { toast } from 'react-toastify';


const Countries = () => {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [select, setSelect] = useState(null)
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

  const normFile = (e) => {
    if (Array.isArray(e)) return e;
    return e?.fileList;
  };

  async function getCountries() {
    try{
      let res = await axios.get(`https://v1.turbotravel.uz/api/countries`)
      setCountries(res.data.data);
    }catch(err){
      console.log(err);
    }finally{
      setLoading(false)
    }
  }

  useEffect(() => {
    getCountries()
  }, [])

  const deleteCountry = async (id) => {
    let token = localStorage.getItem("token")

    try{
      await axios.delete(`https://v1.turbotravel.uz/api/countries/${id}`, {
        headers:{
          "Authorization": `Bearer ${token}`
        }
      });
      getCountries();
      toast.success("O'chirildi")
    }catch(err){
      console.log(err);
      toast.error("ishlamayapti")
    }
  }

  const editCountry = (item) => {
    setSelect(item.id)
    setIsModalOpen(true);
    console.log(item);
    form.setFieldsValue(item);
    
  }
  
  const columns = [
    {
      title: "O'zbekcha",
      dataIndex: 'title_uz',
      key: 'title_uz',
    },
    {
      title: 'English',
      dataIndex: 'title_en',
      key: 'title_en',
    },
    {
      title: 'Russia',
      dataIndex: 'title_ru',
      key: 'title_ru',
    },
    {
      title: 'Turkish',
      dataIndex: 'title_tr',
      key: 'title_tr',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button primary onClick={() => editCountry(record)}>Edit</Button>
          <Button danger onClick={() => deleteCountry(record.id)}>Delete</Button>
        </Space>
      ),
    },
  ];

  const onFinish =async(values) => {
    const formData = new FormData();

    console.log(values.images[0].originFileObj);
    
    formData.append("images", values.images[0].originFileObj);
    formData.append("title_uz", values.title_uz);
    formData.append("title_en", values.title_en);
    formData.append("title_ru", values.title_ru);
    formData.append("title_tr", values.title_tr);


    console.log(formData);
    

    let token = localStorage.getItem("token")
    try{
      if(select){
        await axios.put(`https://v1.turbotravel.uz/api/countries/${select}`, formData, {
          headers:{
            "Authorization": `Bearer ${token}`
          }
        })
      }else{
        await axios.post(`https://v1.turbotravel.uz/api/countries`, formData, {
          headers:{
            "Authorization": `Bearer ${token}`
          }
        })
      }
      setSelect(null)
      toast.success("qo'shildi");
      setIsModalOpen(false);
      form.resetFields();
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
            type="file"
            style={{width:"100%"}}
            label="Rasmni joylash"
            name="images"
            valuePropName="fileList"
            getValueFromEvent={normFile}
            rules={[{ required: true, message: 'Input image' }]}
          >
            <Upload>
              <Button icon={<UploadOutlined />}>Click to Upload</Button>
            </Upload>
          </Form.Item>

          <Form.Item
            label="O'zbekcha"
            name="title_uz"
            rules={[{ required: true, message: 'Input your country' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="English"
            name="title_en"
            rules={[{ required: true, message: 'Input your country' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Russia"
            name="title_ru"
            rules={[{ required: true, message: 'Input your country' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Turkish"
            name="title_tr"
            rules={[{ required: true, message: 'Input your country' }]}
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
    dataSource={countries}
    loading={loading}/>
  </>
  )
;
}
export default Countries;