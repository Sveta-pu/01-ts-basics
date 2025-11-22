type Status = 'loading' | 'success' | 'error';

function logStatus(status: Status): void {
  if (status === 'loading') {
    console.log('Loading...');
  } else if (status === 'success') {
    console.log('Success!');
  } else if (status === 'error') {
    console.log('Something went wrong');
  }
}

console.log(logStatus('loading'));
console.log(logStatus('error'));
console.log(logStatus('success'));

logStatus('loading');
logStatus('error');
logStatus('success');
