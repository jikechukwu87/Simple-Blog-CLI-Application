const fs = require('fs');
const readline = require('readline');

const DB_FILE = 'posts.json';

// Setup the interface for input/output
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Helper to load posts
const loadPosts = () => {
    if (!fs.existsSync(DB_FILE)) return [];
    try {
        const data = fs.readFileSync(DB_FILE, 'utf8');
        return JSON.parse(data);
    } catch (e) {
        return [];
    }
};

// Helper to save posts
const savePosts = (posts) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(posts, null, 2));
};

const startApp = () => {
    console.log('\n--- 📝 SIMPLE BLOG CLI ---');
    console.log('1. View Posts');
    console.log('2. New Post');
    console.log('3. Exit');

    rl.question('\nSelect an option: ', (choice) => {
        if (choice === '1') {
            const posts = loadPosts();
            console.log('\n--- ALL POSTS ---');
            if (posts.length === 0) console.log('No posts yet!');
            posts.forEach((p, i) => console.log(`${i + 1}. ${p.title}`));
            startApp();
        } 
        else if (choice === '2') {
            rl.question('Enter Title: ', (title) => {
                rl.question('Enter Content: ', (content) => {
                    const posts = loadPosts();
                    posts.push({ title, content, date: new Date().toLocaleDateString() });
                    savePosts(posts);
                    console.log(' Post saved!');
                    startApp();
                });
            });
        } 
        else if (choice === '3') {
            console.log('Exiting...');
            rl.close();
        } 
        else {
            console.log('Invalid option.');
            startApp();
        }
    });
};

// Start the app
startApp();