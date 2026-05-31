# The Williams Standard — Report Viewer
# Flask + TinyDB document store serving the React report-viewer kit.

VENV := .venv
PY   := $(VENV)/bin/python
PORT ?= 5000

.DEFAULT_GOAL := help

.PHONY: help
help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[1m%-12s\033[0m %s\n", $$1, $$2}'

$(VENV): requirements.txt ## Create the virtualenv and install dependencies (via uv)
	uv venv $(VENV)
	VIRTUAL_ENV=$(VENV) uv pip install -r requirements.txt
	@touch $(VENV)

.PHONY: install
install: $(VENV) ## Install dependencies into a local virtualenv

.PHONY: run
run: $(VENV) ## Run the development server (PORT=5000 by default)
	$(PY) -m flask --app app run --debug --port $(PORT)

.PHONY: test
test: $(VENV) ## Run the test suite
	$(PY) -m pytest -q

.PHONY: seed
seed: $(VENV) ## Reset the document store and re-seed it
	rm -f data/reports.json
	$(PY) -c "import db; db.init(); print('Seeded', len(db.reports_table()), 'reports into', db.DEFAULT_DB_PATH)"

.PHONY: clean
clean: ## Remove the document store and caches (keeps the virtualenv)
	rm -f data/reports.json
	find . -type d -name __pycache__ -prune -exec rm -rf {} +
	rm -rf .pytest_cache

.PHONY: distclean
distclean: clean ## Also remove the virtualenv
	rm -rf $(VENV)
