import threading
from http import HTTPStatus
from http.server import ThreadingHTTPServer
from urllib.error import HTTPError
from urllib.request import urlopen

import pytest

from dispatcher.server import Handler


@pytest.fixture
def url():
    server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    yield f"http://127.0.0.1:{server.server_port}"
    server.shutdown()
    server.server_close()


def test_health_answers(url):
    with urlopen(f"{url}/health") as response:
        assert response.status == HTTPStatus.OK


def test_other_paths_are_unknown(url):
    with pytest.raises(HTTPError) as error:
        urlopen(f"{url}/run")
    assert error.value.code == HTTPStatus.NOT_FOUND
