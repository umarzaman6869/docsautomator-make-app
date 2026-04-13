function DynamicPlaceholders(ph) {
  
  if (!ph || typeof ph !== "object") return [];

function isArray(x) {
    return Object.prototype.toString.call(x) === "[object Array]";
  }
function fieldForKey(key) {
        if (String(key).indexOf("image_") === 0) {
      return {
        name: key,
        label: key,
        type: "array",
        spec: {
          name: "item",
          label: "Image URL",
          type: "text"
        }
      };
    }

    return { name: key, label: key, type: "text" };
  }
function buildSpec(values) {
    var spec = [];

    if (isArray(values)) {
      for (var i = 0; i < values.length; i++) {
        spec.push(fieldForKey(String(values[i])));
      }
      return spec;
    }

    if (values && typeof values === "object") {
      for (var k in values) {
        if (!Object.prototype.hasOwnProperty.call(values, k)) continue;
        spec.push(fieldForKey(k));
      }
      return spec;
    }

    if (values != null) {
      spec.push(fieldForKey(String(values)));
    }

    return spec;
  }

  var dataSpec = [];
if (ph.main) {
    var mainFields = buildSpec(ph.main);
    for (var m = 0; m < mainFields.length; m++) dataSpec.push(mainFields[m]);
  }
for (var groupName in ph) {
    if (!Object.prototype.hasOwnProperty.call(ph, groupName)) continue;

    if (String(groupName).indexOf("line_items_") === 0) {
      dataSpec.push({
        name: groupName,
        label: groupName,
        type: "array",
        spec: buildSpec(ph[groupName])
      });
    }
  }
return [
    {
      name: "data",
      label: "Data",
      type: "collection",
      spec: dataSpec
    }
  ];
}
