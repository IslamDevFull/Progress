function BackendRoad() {
    return (
        <>
            <div>
                <h2>🟢 LEVEL 1 — Python для Backend</h2>

                <p>Цель: ученик уверенно пишет на Python.</p>
                <ul>

                    <li><span>Python syntax </span></li>
                    <li><span>Variables </span></li>
                    <li><span>Data Types </span></li>
                    <li><span>Operators </span></li>
                    <li><span>if / elif / else </span></li>
                    <li><span>for / while </span></li>
                    <li><span>Lists </span></li>
                    <li><span>Tuples </span></li>
                    <li><span>Sets </span></li>
                    <li><span>Dictionaries </span></li>
                    <li><span>Strings </span></li>
                    <li><span>Functions </span></li>
                    <li><span>*args / **kwargs </span></li>
                    <li><span>Modules </span></li>
                    <li><span>Packages </span></li>
                    <li><span>Exceptions </span></li>
                    <li><span>File handling </span></li>
                    <li><span>JSON </span></li>
                    <li><span>OOP </span></li>
                    <li><span>pip </span></li>
                    <li><span>Virtual Environment </span></li>
                    <li><span>requirements.txt </span></li>
                </ul>

                <p>Практика: консольное приложение управления студентами.</p>
            </div>
            <div>
                <h2>🟢 LEVEL 2 — Git & GitHub</h2>
                <ul>
                    <li>Git</li>
                    <li>GitHub</li>
                    <li>Repository</li>
                    <li>clone</li>
                    <li>add</li>
                    <li>commit</li>
                    <li>push</li>
                    <li>pull</li>
                    <li>Branch</li>
                    <li>Merge</li>
                    <li>.gitignore</li>
                    <li>README</li>
                    <li>Работа с GitHub</li>
                </ul>

                <p>Проект: загрузить Python-проект на GitHub.</p>
            </div>
            <div>
                <h2>🟢 LEVEL 3 — Как работает Web</h2>

                <p>Здесь ученик должен наконец понять, что вообще происходит между React и Backend.</p>
                <ul>
                    <li>Client / Server</li>
                    <li>Browser</li>
                    <li>Server</li>
                    <li>HTTP</li>
                    <li>HTTPS</li>
                    <li>URL</li>
                    <li>Domain</li>
                    <li>IP</li>
                    <li>Request</li>
                    <li>Response</li>
                    <li>Headers</li>
                    <li>Body</li>
                    <li>JSON</li>
                    <li>Cookies</li>
                    <li>HTTP Methods</li>
                    <li>Status Codes</li>
                </ul>
                <p>Главная схема:</p>
                <section>
                    <article>React</article>
                    <article>↓</article>
                    <article>HTTP Request</article>
                    <article>↓</article>
                    <article>Backend</article>
                    <article>↓</article>
                    <article>Database</article>
                    <article>↓</article>
                    <article>Backend</article>
                    <article>↓</article>
                    <article>HTTP Response</article>
                    <article>↓</article>
                    <article>React</article>
                </section>

            </div>
            <div>
                <h2>🟡 LEVEL 4 — SQL</h2>

                <p>До ORM обязательно изучить настоящий SQL.</p>
                <ul>
                    <li>Database</li>
                    <li>Table</li>
                    <li>Row</li>
                    <li>Column</li>
                    <li>Primary Key</li>
                    <li>Foreign Key</li>
                    <li>CREATE</li>
                    <li>INSERT</li>
                    <li>SELECT</li>
                    <li>UPDATE</li>
                    <li>DELETE</li>
                    <li>WHERE</li>
                    <li>ORDER BY</li>
                    <li>LIMIT</li>
                    <li>JOIN</li>
                    <li>GROUP BY</li>
                    <li>HAVING</li>
                    <li>Indexes</li>
                    <li>Relationships</li>
                </ul>
            </div>
            <div>
                <h2>🟡 LEVEL 5 — PostgreSQL</h2>
                <ul>
                    <li>установка PostgreSQL</li>
                    <li>databases</li>
                    <li>users</li>
                    <li>permissions</li>
                    <li>tables</li>
                    <li>relationships</li>
                    <li>PostgreSQL types</li>
                    <li>constraints</li>
                    <li>indexes</li>
                    <li>backup/restore</li>
                    <li>подключение Python к PostgreSQL</li>
                </ul>
                <p>Проект: база данных учебного центра.</p>
                <section>
                    <article>Students</article>
                    <article>Teachers</article>
                    <article>Groups</article>
                    <article>Courses</article>
                    <article>Attendance</article>
                    <article>Payments</article>
                </section>
            </div>
            <div>
                <h2>🔵 LEVEL 6 — FastAPI</h2>
                <p>Вот здесь начинается основной Backend.</p>
                <ul>
                    <li>FastAPI</li>
                    <li>Project structure</li>
                    <li>Routes</li>
                    <li>Endpoints</li>
                    <li>Path parameters</li>
                    <li>Query parameters</li>
                    <li>Request body</li>
                    <li>Response</li>
                    <li>Status codes</li>
                    <li>Swagger</li>
                    <li>OpenAPI</li>
                    <li>Routers</li>
                    <li>Dependencies</li>
                    <li>Middleware</li>
                </ul>

                <p>Например:</p>
                <section>
                    <article>GET /students</article>
                    <article>GET /students/5</article>
                    <article>POST /students</article>
                    <article>PUT /students/5</article>
                    <article>PATCH /students/5</article>
                    <article>DELETE /students/5</article>
                </section>
            </div>
            <div>
                <h2>🔵 LEVEL 7 — Pydantic</h2>
                <ul>
                    <li>Models</li>
                    <li>Schemas</li>
                    <li>Validation</li>
                    <li>Request schemas</li>
                    <li>Response schemas</li>
                    <li>Nested models</li>
                    <li>Optional fields</li>
                    <li>Validation errors</li>
                </ul>
                <p>Например:</p>
                <section style={{ textAlign: 'left' }}>
                    <article>class StudentCreate(BaseModel):</article>
                    <article>name: str</article>
                    <article>age: int</article>
                    <article>phone: str</article>
                </section>
            </div>
            <div>
                <h2>🔵 LEVEL 8 — SQLAlchemy + Alembic</h2>
                <p>Теперь соединяем FastAPI с PostgreSQL.</p>
                <ul>
                    <li>SQLAlchemy</li>
                    <li>Models</li>
                    <li>ORM</li>
                    <li>CRUD</li>
                    <li>Relationships</li>
                    <li>One-to-One</li>
                    <li>One-to-Many</li>
                    <li>Many-to-Many</li>
                    <li>Sessions</li>
                    <li>Queries</li>
                    <li>Alembic</li>
                    <li>Migrations</li>
                </ul>
                <p>Схема:</p>
                <section>
                    <article>FastAPI</article>
                    <article>↓</article>
                    <article>SQLAlchemy</article>
                    <article>↓</article>
                    <article>PostgreSQL</article>
                </section>
            </div>
            <div>
                <h2>🔴 LEVEL 9 — Authentication</h2>
                <p>Очень важный уровень.</p>
                <ul>
                    <li>Registration</li>
                    <li>Login</li>
                    <li>Password hashing</li>
                    <li>JWT</li>
                    <li>Access Token</li>
                    <li>Refresh Token</li>
                    <li>Authentication</li>
                    <li>Authorization</li>
                    <li>Roles</li>
                    <li>Permissions</li>
                    <li>Protected routes</li>
                </ul>
                <p>Например:</p>
                <section style={{ textAlign: 'left' }}>
                    <article>Admin</article>
                    <article>├── create student</article>
                    <article>├── delete student</article>
                    <article>└── view payments</article>
                    <br />
                    <article>Teacher</article>
                    <article>├── view students</article>
                    <article>└── mark attendance</article>
                    <br />
                    <article>Student</article>
                    <article>└── view own profile</article>
                </section>
            </div>
            <div>
                <h2>🔵 LEVEL 10 — Advanced FastAPI</h2>
                <ul>
                    <li>Dependency Injection</li>
                    <li>Middleware</li>
                    <li>Background Tasks</li>
                    <li>File Upload</li>
                    <li>Static Files</li>
                    <li>CORS</li>
                    <li>Environment Variables</li>
                    <li>.env</li>
                    <li>Error handling</li>
                    <li>Logging</li>
                    <li>Pagination</li>
                    <li>Filtering</li>
                    <li>Searching</li>
                    <li>Sorting</li>
                </ul>
            </div>
            <div>
                <h2>🟣 LEVEL 11 — MongoDB</h2>
                <p>Не делаем MongoDB основной базой.</p>
                <p>Ученику достаточно понять:</p>
                <ul>
                    <li>SQL vs NoSQL</li>
                    <li>MongoDB</li>
                    <li>Database</li>
                    <li>Collection</li>
                    <li>Document</li>
                    <li>CRUD</li>
                    <li>Queries</li>
                    <li>Indexes</li>
                    <li>Embedding</li>
                    <li>References</li>
                    <li>Python + MongoDB</li>
                </ul>
                <p>Главная идея:</p>
                <section>
                    <article>PostgreSQL</article>
                    <article>↓</article>
                    <article>Tables → Rows</article>
                    <br />
                    <article>MongoDB</article>
                    <article>↓</article>
                    <article>Collections → Documents</article>
                </section>
            </div>
            <div>
                <h2>🟠 LEVEL 12 — Django</h2>
                <p>Теперь ученик уже понимает Backend и поэтому сможет нормально понять Django.</p>
                <ul>
                    <li>Django</li>
                    <li>Project</li>
                    <li>App</li>
                    <li>URLs</li>
                    <li>Views</li>
                    <li>Models</li>
                    <li>Django ORM</li>
                    <li>Migrations</li>
                    <li>Admin Panel</li>
                    <li>Templates</li>
                    <li>Forms</li>
                    <li>Authentication</li>
                    <li>Permissions</li>
                    <li>Middleware</li>
                    <li>Static / Media</li>
                </ul>
            </div>
            <div>
                <h2>🔴 LEVEL 13 — Django REST Framework</h2>
                <p>Это особенно важно.</p>
                <ul>
                    <li>DRF</li>
                    <li>Serializers</li>
                    <li>API Views</li>
                    <li>ViewSets</li>
                    <li>Routers</li>
                    <li>Permissions</li>
                    <li>Authentication</li>
                    <li>JWT</li>
                    <li>Pagination</li>
                    <li>Filtering</li>
                    <li>API documentation</li>
                </ul>
                <p>И здесь можно сделать сравнение:</p>
                <section style={{ display: 'flex', textAlign: 'left', justifyContent: 'space-evenly' }}>
                    <aside>
                        <article>FastAPI</article>
                        <article>Router</article>
                        <article>Pydantic</article>
                        <article>Dependency</article>
                        <article>SQLAlchemy</article>
                        <article>JWT</article>
                        <article>REST API</article>
                    </aside>
                    <aside>
                        <article>Django + DRF</article>
                        <article>URL</article>
                        <article>Serializer</article>
                        <article>Permission</article>
                        <article>Django ORM</article>
                        <article>JWT</article>
                        <article>REST API</article>
                    </aside>
                </section>
                <p>Ученики увидят, что одну и ту же задачу можно решать разными инструментами.</p>
            </div>
            <div>
                <div>⚫ LEVEL 14 — Docker</div>
                <ul>
                    <li>Docker</li>
                    <li>Image</li>
                    <li>Container</li>
                    <li>Dockerfile</li>
                    <li>Ports</li>
                    <li>Volumes</li>
                    <li>Environment Variables</li>
                    <li>Docker Compose</li>
                    <li>PostgreSQL + Docker</li>
                    <li>FastAPI + Docker</li>
                </ul>

                <p>Финальная схема:</p>
                <section>
                    <section> Docker</section>
                    <section> ┌─────────────────────┐</section>
                    <section>      FastAPI            </section>
                    <section>      ↓              </section>
                    <section>      PostgreSQL         </section>
                    <section> └─────────────────────┘</section>
                </section>
            </div>
            <div>
                <h2>⚫ LEVEL 15 — Testing</h2>
                <ul>
                    <li>pytest</li>
                    <li>Unit Tests</li>
                    <li>API Tests</li>
                    <li>Test Database</li>
                    <li>Authentication Tests</li>
                    <li>CRUD Tests</li>
                    <li>Error Tests</li>
                </ul>
            </div>
            <div>
                <h2>🚀 LEVEL 16 — Deployment</h2>
                <p>Ученик должен самостоятельно вывести Backend в интернет.</p>
                <ul>
                    <li>Linux basics</li>
                    <li>Server</li>
                    <li>SSH</li>
                    <li>Environment Variables</li>
                    <li>Docker deployment</li>
                    <li>PostgreSQL</li>
                    <li>Domain</li>
                    <li>HTTPS</li>
                    <li>Logs</li>
                    <li>Restarting services</li>
                </ul>

                <p>И получить:</p>
                <section>https://api.myproject.com</section>
            </div>
            <div>
                <h2>🏆 LEVEL 17 — Final Project</h2>
                <p>Здесь ученик собирает всё вместе.</p>
                <p>Я бы дал один большой проект, например:</p>
                <p>Student Management System</p>
                <section>
                    <article>Authentication</article>
                    <article>↓</article>
                    <article>Users</article>
                    <article>↓</article>
                    <article>Students</article>
                    <article>Teachers</article>
                    <article>Groups</article>
                    <article>Courses</article>
                    <article>Attendance</article>
                    <article>Payments</article>
                    <article>Tasks</article>
                    <article>Files</article>
                    <article>Roles</article>
                    <article>Permissions</article>
                </section>
                <p>API:</p>
                <section>
                    <article>/auth</article>
                    <article>/users</article>
                    <article>/students</article>
                    <article>/teachers</article>
                    <article>/groups</article>
                    <article>/courses</article>
                    <article>/attendance</article>
                    <article>/payments</article>
                    <article>/tasks</article>
                    <article>/files</article>
                </section>
                <p>Frontend можно подключить через React, что особенно хорошо подходит твоей образовательной программе:</p>
                <section>
                    <article>React</article>
                    <article>↓</article>
                    <article>REST API</article>
                    <article>↓</article>
                    <article>FastAPI</article>
                    <article>↓</article>
                    <article>PostgreSQL</article>
                </section>
            </div>
            <div>
                <section>
                    <article>создать Backend </article>
                    <article>↓</article>
                    <article>спроектировать БД </article>
                    <article>↓</article>
                    <article>написать REST API </article>
                    <article>↓</article>
                    <article>подключить PostgreSQL </article>
                    <article>↓</article>
                    <article>сделать</article>
                    <article>↓</article>
                    <article>регистрацию/login </article>
                    <article>↓</article>
                    <article>JWT </article>
                    <article>↓</article>
                    <article>роли и права </article>
                    <article>↓</article>
                    <article>загрузку файлов </article>
                    <article>↓</article>
                    <article>протестировать API </article>
                    <article>↓</article>
                    <article>упаковать в Docker</article>
                    <article>↓</article>
                    <article>разместить сервер в интернете </article>
                    <article>↓</article>
                    <article>подключить React.</article>
                </section>
                <p>И это уже будет гораздо ближе к реальному Junior Backend Developer, а не просто «человек, который прошёл Python и Django».</p>
            </div>
            <div>
                <h1>Для изучение</h1>
                <ul>
                <li>TanStack</li>
                <li>Query</li>
                </ul>
            </div>
        </>
    )
}

export default BackendRoad