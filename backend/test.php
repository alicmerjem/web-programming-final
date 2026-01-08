<?php
// test_your_dao_errors.php
echo "<h1>Testing YOUR ExamDao Error Handling</h1>";

// First, let's see the original DAO works
echo "<h3>1. Testing normal connection:</h3>";
require_once 'rest/dao/ExamDao.php';
$dao = new ExamDao();  // Should show "Connected successfully"

echo "<h3>2. Testing with wrong credentials (need to modify your file temporarily):</h3>";
echo "To test this, temporarily change in your ExamDao.php:<br>";
echo "1. Change <code>\$DB_NAME = 'classicmodels';</code> to <code>\$DB_NAME = 'WRONG_DB';</code><br>";
echo "2. Refresh this page<br>";
echo "3. You should see: 'Connection failed: SQLSTATE[HY000] [1049] Unknown database'<br>";
echo "4. Also check the typo in error message: 'Connemployees_performance_reportection'<br>";
?>