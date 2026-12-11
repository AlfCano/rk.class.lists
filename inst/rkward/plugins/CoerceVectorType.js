// this code was generated using the rkwarddev package.
// perhaps don't make changes here, but in the rkwarddev script instead!



function preprocess(is_preview){
	// add requirements etc. here

}

function calculate(is_preview){
	// read in variables from dialog


	// the R code to be evaluated

    function parseVar(fullPath) {
      if (!fullPath) return "";
      if (fullPath.indexOf("[[") > -1) {
        var inner = fullPath.split("[[")[1].replace("]]", "");
        return inner.replace(/"/g, "");
      } else if (fullPath.indexOf("$") > -1) {
        return fullPath.split("$")[1];
      }
      return fullPath;
    }

    var df = getValue("cv_df");
    var raw_vars = getValue("cv_obj");
    var type = getValue("cv_type");
    var sfx = getValue("cv_sfx").replace(/"/g, "");

    var fn_map = {
      "integer": "as.integer",
      "numeric": "as.numeric",
      "character": "as.character",
      "factor": "as.factor",
      "logical": "as.logical",
      "null": "as.null"
    };
    var fn = fn_map[type] || "as.factor";

    if (!df || df === "") {
      var single_obj = raw_vars.split("\n").filter(Boolean)[0];
      if (!single_obj) return;
      echo("input_vec <- " + single_obj + "\n");
      echo("vec_obj <- " + fn + "(input_vec)\n");
    } else {
      var cols = raw_vars.split("\n").map(parseVar).filter(Boolean);
      if (cols.length === 0) return;
      var cols_r = "c(" + cols.map(function(c){ return "\"" + c + "\""; }).join(", ") + ")";

      echo("vec_obj <- as.data.frame(" + df + ")\n");
      echo("for (col_nm in " + cols_r + ") {\n");
      echo("  out_col <- if (\"" + sfx + "\" != \"\") paste0(col_nm, \"" + sfx + "\") else col_nm\n");
      echo("  vec_obj[[out_col]] <- " + fn + "(vec_obj[[col_nm]])\n");
      echo("}\n");
    }
  
}

function printout(is_preview){
	// printout the results
	new Header(i18n("Coerce Vector Type results")).print();
echo("rk.header(\"Vector Type Coercion completed.\")\n");
	//// save result object
	// read in saveobject variables
	var cvSave = getValue("cv_save");
	var cvSaveActive = getValue("cv_save.active");
	var cvSaveParent = getValue("cv_save.parent");
	// assign object to chosen environment
	if(cvSaveActive) {
		echo(".GlobalEnv$" + cvSave + " <- vec_obj\n");
	}

}

