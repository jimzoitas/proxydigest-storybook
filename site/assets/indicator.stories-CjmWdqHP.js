import{I as n}from"./indicator-DCx5w0fK.js";import"./iframe-EhZ2EXND.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";const d={title:"Design System Package/Indicator",component:n,parameters:{layout:"centered",controls:{include:["value","label","variant"]},docs:{description:{component:"Use a warning dot for missing information. On a settings button, describe the warning on the button and omit the dot label so the warning is announced once."}}},args:{value:3,label:"3 unread messages"},argTypes:{value:{control:{type:"select",labels:{false:"Hidden",true:"Dot"}},options:[!1,1,3,12,"99+",!0]},label:{control:"text"},variant:{control:"select",options:["primary","secondary","warning"],if:{arg:"value",eq:!0},description:"Warning is available for dots only."}}},a={},r={args:{value:!0,label:"New activity"}},e={parameters:{controls:{include:["label"]}},args:{value:!0,variant:"warning",label:"Missing label settings"}},t={args:{value:"99+",label:"More than 99 unread messages"}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    value: true,
    label: "New activity"
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["label"]
    }
  },
  args: {
    value: true,
    variant: "warning",
    label: "Missing label settings"
  }
}`,...e.parameters?.docs?.source},description:{story:"Name the warning here only when the parent control does not already describe it.",...e.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    value: "99+",
    label: "More than 99 unread messages"
  }
}`,...t.parameters?.docs?.source}}};const u=["Playground","Dot","WarningDot","CompactText"];export{t as CompactText,r as Dot,a as Playground,e as WarningDot,u as __namedExportsOrder,d as default};
