# Go

### 1.1 变量声明

```go
package main

import "fmt"

func main() {
    // 方式1：声明后赋值
    var name string
    name = "Go语言"
    fmt.Println(name)

    // 方式2：声明时赋值
    var age int = 10
    fmt.Println(age)

    // 方式3：自动推导类型
    var isStudent = true
    fmt.Println(isStudent)

    // 方式4：短变量声明（最常用）
    city := "北京"
    fmt.Println(city)
}
```

### 1.2 数据类型

```go

// 整数
var a int = 10
var b uint = 5

// 浮点数
var f1 float32 = 3.14
f2 := 3.14  // 默认 float64

// 字符串
str := "Hello"
```

### 1.3 数组

```go
func main() {
    // 声明并初始化
    var a [3]int                    // [0 0 0]
    b := [3]int{1, 2, 3}           // [1 2 3]
    c := [4]string{"Go", "Java"}   // [Go Java  ]

    // 自动推断长度
    d := [...]int{1, 2, 3, 4, 5}

    // 指定索引赋值
    e := [...]int{0: 1, 5: 5, 9: 9}

    // 访问和修改
    fmt.Println(e[6])   // 0
    e[6] = 100

    // 遍历
    for i := 0; i < len(e); i++ {
        fmt.Println(e[i])
    }

    for index, value := range e {
        fmt.Println(index, value)
    }

    // 数组是值类型，赋值会复制
    f := [...]int{1, 2, 3}
    g := f
    g[0] = 100
    fmt.Println(f)  // [1 2 3] - 原数组不变
}
```

### 1.4 切片（Slice）

```go
func main() {
    // 创建切片
    nums := make([]int, 0, 0)

    // 尾部插入
    nums = append(nums, 1, 2, 3, 4, 5)

    // 头部插入
    nums = append([]int{-1, 0}, nums...)

    // 索引插入
    nums = append(nums[:2], append([]int{999}, nums[2:]...)...)

    // 删除元素
    // 从头部删除3个
    num1[3:]

    // 从尾部删除3个
    num1[:len(num1)-3]

    // 从索引2开始删除
    append(num1[:2], num1[3:]...)

    // 清空切片
    num1[:0]

    // 切片复制
    src := []int{1, 2, 3}
    dst := make([]int, 3)
    copy(dst, src)
}
```

### 1.5 Map（字典）

```go
func main() {
    // 字面量创建
    mp := map[int]string{
        1: "one",
        2: "two",
        3: "three",
    }

    // make 创建
    mp1 := make(map[int]string, 8)
    mp1[1] = "one"

    // 读取值
    val := mp2["one"]
    fmt.Println(val)

    // 读取值并检查 key 是否存在
    val, exist := mp2["four"]
    if exist {
        fmt.Println(val)
    } else {
        fmt.Println("key 不存在")
    }

    // 删除 key
    delete(mp2, "two")

    // 遍历
    for key, val := range mp2 {
        fmt.Println(key, val)
    }
}
```

### 1.6 字符串

```go
import "strings"

func main() {
    // 字符串拼接
    str1 := "Hello"
    str2 := str1 + " World"

    // 使用 strings.Builder（高效拼接）
    var builder strings.Builder
    builder.WriteString("Hello")
    builder.WriteString(" World")
    fmt.Println(builder.String())

    // 字符串克隆
    src := "this is a string"
    dst := strings.Clone(src)

    // 字符串转字节切片
    bytes := []byte(str)
    bytes = append(bytes, 96, 97)
    str = string(bytes)
}
```

### 1.7 条件判断

```go
func main() {
    // if-else
    if score := 86; score >= 60 {
        fmt.Println("及格")
    } else {
        fmt.Println("不及格")
    }

    // switch（支持多条件）
    day := 3
    switch day {
    case 1, 2, 3, 4, 5:
        fmt.Println("工作日")
    case 6, 7:
        fmt.Println("周末")
    }
}
```

### 1.8 循环控制

```go
func main() {
    // 基本循环
    for i := 0; i < 10; i++ {
        fmt.Println(i)
    }

    // 标签跳出多层循环
Outer:
    for i := 0; i < 10; i++ {
        for j := 0; j < 10; j++ {
            if i <= j {
                break Outer  // 跳出 Outer 标签的循环
            }
            fmt.Println(i, j)
        }
    }
}
```

### 1.9 输入输出

```go
import "fmt"

func main() {
    // 输出
    fmt.Println("换行输出")
    fmt.Print("不换行输出")

    // 输入
    var name string
    fmt.Scan(&name)

    var age int
    n, err := fmt.Scan(&age)
    fmt.Println(n, err, age)
}
```

---

## 2. 函数

### 2.1 函数定义

```go
// 基本函数
func sum(a int, b int) int {
    return a + b
}

// 多返回值
func div(a, b int) (int, error) {
    if b == 0 {
        return 0, fmt.Errorf("division by zero")
    }
    return a / b, nil
}
```

### 2.2 递归函数

```go
func fn1(n int) {
    if n > 0 {
        fmt.Println(n)
        n--
        fn1(n)  // 递归调用
    }
}
```

### 2.3 指针

```go
func main() {
    a := 10
    p := &a           // & 获取变量地址
    rawNum := *p      // * 解引用，获取指针指向的值

    // 指针类型
    var numPtr *int = &a
    fmt.Println(numPtr)   // 地址：0xc0000140a8
    fmt.Println(*numPtr)  // 值：10

    // new 创建指针
    var numPtr1 *int
    numPtr1 = new(int)
    fmt.Println(numPtr1)    // 地址
    fmt.Println(*numPtr1)   // 0（零值）

    // new vs make
    fmt.Println(new(int))      // *int
    fmt.Println(new([]int))    // *[]int（未初始化，不能直接用）
    fmt.Println(make([]int, 10, 100))  // []int（已初始化）
}
```

### 2.4 defer

```go
// 多个 defer：后进先出（栈）
func main() {
    defer fmt.Println(1)
    defer fmt.Println(2)
    defer fmt.Println(3)
    // 输出：3, 2, 1
}

// defer 确保资源释放
func add(wg *sync.WaitGroup) {
    defer wg.Done()  // 函数结束时调用
    // ...
}
```

---

## 3. 结构体与方法

### 3.1 基本结构体

```go
type Person struct {
    Name    string
    Age     int
    Address string
}

func main() {
    // 方式1：字段名初始化
    p1 := Person{
        Name:    "张三",
        Age:     18,
        Address: "北京",
    }

    // 方式2：按顺序初始化
    p4 := Person{"喜羊羊", 18, "北京"}

    // 方式3：new 返回指针
    p2 := new(Person)
    p2.Name = "李四"

    // 方式4：直接取地址
    p3 := &Person{
        Name: "喜羊羊",
        Age:  18,
    }

    // 访问字段（指针可以直接访问）
    fmt.Println(p3.Name)
}
```

### 3.2 复杂结构体

```go
type Address struct {
    City string
    Road string
}

type Person struct {
    Name  string
    Age   []int
    Hobby map[string]string
    Address  // 匿名字段（继承）
}

type Course struct {
    Name string
}

type Student struct {
    Name   string
    Course []Course  // 嵌套切片
}

func main() {
    p1 := Person{
        Name:  "张三",
        Age:   []int{1, 23, 3},
        Hobby: map[string]string{"游泳": "去游泳"},
    }

    // 访问嵌套字段
    niuma := Person{
        Name: "小张",
        Address: Address{
            City: "北京",
            Road: "五道口",
        },
    }
    fmt.Println(niuma.City)        // 直接访问
    fmt.Println(niuma.Address.City) // 通过 Address 访问
}
```

### 3.3 结构体方法

```go
type Person struct {
    Name string
    Age  int
}

// 值接收者（不修改原值）
func (p Person) PrintInfo() {
    fmt.Printf("姓名: %v 年龄: %v\n", p.Name, p.Age)
}

// 指针接收者（可修改原值）
func (p *Person) SetName(name string, age int) {
    p.Name = name
    p.Age = age
}

// 结构体方法
func (p Person) SayHello() {
    fmt.Println("大家好，我叫", p.Name)
}

func main() {
    p1 := Person{Name: "张三", Age: 20}
    p1.PrintInfo()
    p1.SetName("王五", 40)  // 即使是指针接收者，值类型也能调用
    p1.PrintInfo()
}
```

### 3.4 结构体传参

```go
func updatePerson(p *Person) {
    p.Name = "我被改了"
}

func main() {
    p4 := Person{"喜羊羊", 18, "北京"}
    p5 := &p4

    updatePerson(p5)
    fmt.Println(p4)  // {我被改了 18 北京} - 被修改了
}
```

---

## 4. 接口

### 4.1 基本接口

```go
type Speaker interface {
    Speak()
}

type Dog struct {
    Name string
}

// 指针接收者实现接口
func (d *Dog) Speak() {
    fmt.Println("Dog is Speak")
}

func main() {
    var s Speaker
    d1 := Dog{Name: "旺财"}
    s = &d1  // 必须用指针，因为 Speak 是 *Dog 方法
    s.Speak()
}
```

### 4.2 多接口实现

```go
type Runner interface {
    Run()
}

type Speaker interface {
    Speak()
}

type Dog struct{}

func (d Dog) Run() {
    fmt.Println("Dog is running")
}

func (d Dog) Speak() {
    fmt.Println("Dog is speaking")
}

// 接口嵌套
type Animal interface {
    Runner
    Speaker
}

func main() {
    d1 := Dog{}
    var r Runner = d1
    var s Speaker = d1
    r.Run()
    s.Speak()

    var a Animal = d1
    a.Run()
    a.Speak()
}
```

### 4.3 接口类型断言

```go
type Animal interface {
    SetName(string)
    GetName() string
}

type Cat struct {
    Name string
}

func (c *Cat) SetName(name string) {
    c.Name = name
}

func (c Cat) GetName() string {
    return c.Name
}

type Dog struct {
    Name string
}

func (d *Dog) SetName(name string) {
    d.Name = name
}

func (d Dog) GetName() string {
    return d.Name
}
```

### 4.4 空接口与类型断言

```go
// 空接口（可接收任何类型）
type EmptyInterface interface{}

func testEmptyInterface(a EmptyInterface) {
    fmt.Println(a)
}

// 类型断言
func MyPrint(a interface{}) {
    if _, ok := a.(string); ok {
        fmt.Println("这是一个字符串")
    } else if _, ok := a.(int); ok {
        fmt.Println("这是一个整数")
    } else if _, ok := a.(bool); ok {
        fmt.Println("这是一个布尔值")
    }
}

func main() {
    testEmptyInterface("这是一个空接口")
    testEmptyInterface(123)
    testEmptyInterface(3.14)
    testEmptyInterface(true)

    MyPrint("hello")
    MyPrint(123)
    MyPrint(true)
}
```

### 4.5 接口多态示例

```go
type Usber interface {
    start()
    stop()
}

type Phone struct {
    Name string
}

func (p Phone) start() {
    fmt.Println(p.Name, "手机开始工作了")
}

func (p Phone) stop() {
    fmt.Println(p.Name, "手机停止工作了")
}

type Camera struct{}

func (c Camera) start() {
    fmt.Println("相机开始工作了")
}

func (c Camera) stop() {
    fmt.Println("相机停止工作了")
}

type Computer struct{}

func (c Computer) work(usb Usber) {
    usb.start()
    usb.stop()
}

func main() {
    var computer = Computer{}
    var p1 = Phone{Name: "小米"}
    var c1 = Camera{}

    computer.work(p1)
    computer.work(c1)
}
```

---

## 5. 并发编程

### 5.1 Goroutine

```go
import "sync"

var wg sync.WaitGroup

func test1() {
    for i := 0; i < 8; i++ {
        fmt.Println("test1")
    }
    wg.Done()
}

func test2() {
    for i := 0; i < 8; i++ {
        fmt.Println("test2")
    }
    wg.Done()
}

func main() {
    wg.Add(1)
    go test1()  // 启动 goroutine

    wg.Add(1)
    go test2()  // 启动 goroutine

    wg.Wait()  // 等待所有 goroutine 执行完毕
    fmt.Println("main 线程结束")
}
```

### 5.2 Goroutine 传参

```go
func test1(num int) {
    defer wg.Done()
    for i := 0; i < 5; i++ {
        fmt.Println("test1", num, i)
    }
}

func main() {
    for i := 0; i < 5; i++ {
        wg.Add(1)
        go test1(i)  // 传递参数
    }
    wg.Wait()
}
```

### 5.3 Channel（管道）

```go
func main() {
    // 创建带缓冲的管道
    ch := make(chan int, 3)
    ch <- 10
    ch <- 20

    // 从管道读取
    a := <-ch
    b := <-ch
    fmt.Println(a, b)

    // 管道是引用类型
    ch1 := make(chan int, 3)
    ch1 <- 100
    ch2 := ch1
    ch2 <- 200
    fmt.Println(<-ch1)

    // 循环遍历管道（必须先 close）
    ch3 := make(chan int, 10)
    for i := 1; i <= 10; i++ {
        ch3 <- i
    }
    close(ch3)  // 必须关闭才能 range

    for v := range ch3 {
        fmt.Println(v)
    }
}
```

### 5.4 生产者-消费者模型

```go
var wg sync.WaitGroup

func producer(ch chan int) {
    defer wg.Done()
    for i := 1; i <= 5; i++ {
        ch <- i
    }
    close(ch)  // 生产完毕，关闭管道
}

func consumer(ch chan int) {
    defer wg.Done()
    for v := range ch {
        fmt.Println("收到", v)
    }
}

func main() {
    ch := make(chan int, 5)
    wg.Add(2)
    go producer(ch)
    go consumer(ch)
    wg.Wait()
}
```

### 5.5 互斥锁（Mutex）

```go
// 多个协程操作同一个变量，就要加锁
// 读锁：RLock() / RUnlock()
// 写锁：Lock() / Unlock()

var num = 0
var mu sync.Mutex

func add(wg *sync.WaitGroup) {
    defer wg.Done()
    for i := 0; i < 1000; i++ {
        mu.Lock()  // 加写锁
        num++
        mu.Unlock()  // 解锁
    }
}

func main() {
    var wg sync.WaitGroup
    wg.Add(2)
    go add(&wg)
    go add(&wg)
    wg.Wait()
    fmt.Println(num)  // 2000
}
```

---

## 6. 高级特性

### 6.1 反射

```go
import "reflect"

// 1. 查看变量类型
// 2. 查看变量的值
// 3. 修改变量的值
// 4. 读取结构体字段
// 5. 调用结构体方法

type User struct {
    Name string
    Age  int
}

func (u User) Say() {
    fmt.Println("Hello,", u.Name)
}

func main() {
    var a int = 10
    t := reflect.TypeOf(a)     // 查看类型
    v := reflect.ValueOf(a)    // 查看值

    // 反射修改变量（需要传指针）
    b := 30
    v2 := reflect.ValueOf(&b)
    v2 = v2.Elem()  // 获取指针指向的值
    v2.SetInt(50)

    // 结构体反射
    u := User{Name: "张三", Age: 18}
    t1 := reflect.TypeOf(u)
    v3 := reflect.ValueOf(u)

    fmt.Println("字段数量", t1.NumField())

    for i := 0; i < t1.NumField(); i++ {
        fmt.Println("字段名", t1.Field(i).Name)
        fmt.Println("字段值", v3.Field(i))
    }

    // 修改结构体值
    s := User{Name: "张三", Age: 18}
    v4 := reflect.ValueOf(&s).Elem()
    v4.Field(0).SetString("李四")
    v4.Field(1).SetInt(20)

    // 调用方法
    method := v4.MethodByName("Say")
    method.Call(nil)
}
```

### 6.2 反射读取 Tag

```go
type User struct {
    Name string `json:"name" db:"user_name"`
    Age  int    `json:"age"  db:"user_age"`
}

func main() {
    u := User{}
    t := reflect.TypeOf(u)

    for i := 0; i < t.NumField(); i++ {
        field := t.Field(i)
        fmt.Println("字段名", field.Name)
        fmt.Println("json tag", field.Tag.Get("json"))
        fmt.Println("db tag", field.Tag.Get("db"))
    }
}
```

### 6.3 泛型

```go
// 泛型函数
func Max[T int | float64](a T, b T) T {
    if a > b {
        return a
    }
    return b
}

func main() {
    fmt.Println(Max(10, 20))      // int
    fmt.Println(Max(3.5, 2.1))    // float64
}
```

### 6.4 JSON 序列化/反序列化

```go
import "encoding/json"

type User struct {
    Name string `json:"name"`
    Age  int    `json:"age"`
}

func main() {
    // JSON → 结构体
    str := `{"name":"tom","age":18}`
    var u User
    json.Unmarshal([]byte(str), &u)

    // 结构体 → JSON
    p1 := User{Name: "张三", Age: 20}
    data, _ := json.Marshal(p1)
    fmt.Println(string(data))  // {"name":"张三","age":20}
}
```

### 6.5 时间处理

```go
import "time"

func main() {
    // 获取当前时间
    now := time.Now()
    fmt.Println(now)

    // 获取时间分量
    fmt.Println(now.Year())
    fmt.Println(now.Month())
    fmt.Println(now.Day())
    fmt.Println(now.Hour())
    fmt.Println(now.Minute())
    fmt.Println(now.Second())

    // 格式化（Go 的格式化时间是固定的：2006-01-02 15:04:05）
    fmt.Println(now.Format("2006-01-02 15:04:05"))
    fmt.Println(now.Format("2006-01-02"))
    fmt.Println(now.Format("15:04:05"))

    // 时间戳
    fmt.Println(now.Unix())  // 秒级时间戳

    // 时间戳 → 时间
    fmt.Println(time.Unix(1770256171, 0))

    // 时间运算
    deadline := time.Now().Add(1 * time.Hour)
    if time.Now().After(deadline) {
        fmt.Println("已超时")
    } else {
        fmt.Println("未超时")
    }
}
```

### 6.6 文件操作

```go
import "os"

func main() {
    // 创建文件
    file, err := os.Create("test.txt")
    if err != nil {
        fmt.Println("创建失败", err)
        return
    }
    file.WriteString("hello\n")
    file.WriteString("golang\n")
    defer file.Close()  // 确保关闭文件

    // 读取文件
    data, err := os.ReadFile("test.txt")
    if err != nil {
        fmt.Println("读取失败", err)
        return
    }
    fmt.Println(string(data))
}
```

---

## 7. Gin Web 框架

### 7.1 基础项目结构

```
gin_student/
├── main.go                 # 入口文件
├── routers/                # 路由
│   ├── api.go
│   ├── page.go
│   └── uploadApi.go
├── controllers/            # 控制器
│   ├── apiPage/
│   ├── uploadFile/
│   ├── cookieSet/
│   └── sessionSet/
└── static/                 # 静态资源
```

### 7.2 基础设置

```go
package main

import (
    "github.com/gin-gonic/gin"
    "github.com/gin-contrib/sessions"
    "github.com/gin-contrib/sessions/redis"
)

// 全局中间件
func MyMiddleware() gin.HandlerFunc {
    return func(c *gin.Context) {
        fmt.Println("我是全局中间件")
        c.Next()  // 继续后续处理
        // c.Abort()  // 停止后续接口
        fmt.Println("请求结束")
    }
}

func main() {
    // 创建路由引擎
    router := gin.Default()
    router.Use(MyMiddleware())  // 全局中间件

    // 静态资源
    router.Static("/static", "./static")

    // 模板
    router.LoadHTMLGlob("template/**/*")

    // Session 存储
    store, _ := redis.NewStore(10, "tcp", "127.0.0.1:6379", "", []byte("secret"))
    router.Use(sessions.Sessions("mysession", store))

    // 初始化路由
    routers.ApiRouterInit(router)
    routers.PageRouterInit(router)

    router.Run(":3030")  // 启动服务
}
```

### 7.3 路由定义

```go
package routers

import (
    "gin-quickstart/controllers/apiPage"
    "github.com/gin-gonic/gin"
)

func ApiRouterInit(r *gin.Engine) {
    api := r.Group("/api")
    {
        api.GET("/user", apiPage.UserControllers{}.Index)
        api.POST("/login", apiPage.UserControllers{}.UserLogin)
        api.GET("/user/:id", apiPage.UserControllers{}.UserId)
        api.GET("/article/:id", apiPage.UserControllers{}.ArticelId)
        api.POST("/xml", apiPage.UserControllers{}.XmlHtml)
    }
}
```

### 7.4 控制器

```go
package apiPage

import (
    "github.com/gin-gonic/gin"
)

// 请求结构体
type User struct {
    Name string `form:"name"`
    Age  int    `form:"age"`
}

type Login struct {
    Username string `form:"username" binding:"required"`
    Password string `form:"password" binding:"required"`
}

type UserControllers struct {
    BaseController
}

// GET 参数绑定
func (con UserControllers) Index(c *gin.Context) {
    var user User
    c.ShouldBindQuery(&user)
    c.JSON(200, gin.H{
        "name": user.Name,
        "age":  user.Age,
    })
}

// POST 表单绑定
func (con UserControllers) UserLogin(c *gin.Context) {
    var login Login
    err := c.ShouldBind(&login)
    if err != nil {
        c.JSON(200, gin.H{"error": err.Error()})
    } else {
        c.JSON(200, login)
    }
}

// 路径参数
func (con UserControllers) UserId(c *gin.Context) {
    id := c.Param("id")
    c.JSON(200, gin.H{"id": id})
}

// 混合参数（路径 + Query）
func (con UserControllers) ArticleId(c *gin.Context) {
    // /article/100?page=2
    id := c.Param("id")
    page := c.Query("page")
    c.JSON(200, gin.H{
        "id":   id,
        "page": page,
    })
}
```

### 7.5 请求参数绑定方式

| 请求类型  | 方法                      |
| --------- | ------------------------- |
| GET 参数  | `ShouldBindQuery()`       |
| POST 表单 | `ShouldBind()`            |
| JSON      | `ShouldBindJSON()`        |
| XML       | `ShouldBindBodyWithXML()` |

### 7.6 基础控制器

```go
package apiPage

import (
    "github.com/gin-gonic/gin"
    "net/http"
)

type BaseController struct{}

func (con BaseController) Success(msg string) {
    gin.H{
        "code": http.StatusOK,
        "msg":  msg,
    }
}

func (con BaseController) Error(msg string) {
    gin.H{
        "code": http.StatusBadRequest,
        "msg":  msg,
    }
}
```

---

## 8. 包管理与导入

### 8.1 包的导入

```go
package main

import (
    "fmt"
    "student_go_01/calc"   // 导入自定义包
    T "student_go_01/tools"  // 包别名
    "github.com/shopspring/decimal"  // 第三方包
)

func main() {
    sum := calc.Add(10, 20)
    fmt.Println(sum)

    T.TestPrint()  // 使用别名
    T.SortPrint()

    ss := T.Add(2, 3)
    fmt.Println(ss)
}
```

### 8.2 包的定义

```go
// calc/calc.go
package calc

func Add(a int, b int) int {
    return a + b
}

func Sub(a int, b int) int {
    return a - b
}
// tools/calc.go
package tools

func Add(a int, b int) int {
    return a + b
}
// version/version.go
package version

const Version string = "1.0.0"
```

---
