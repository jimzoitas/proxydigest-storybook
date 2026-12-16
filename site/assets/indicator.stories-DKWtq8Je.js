import{I as s}from"./indicator-DF-eo62J.js";import"./iframe-DB1jACKI.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";const d={title:"Design System Package/Indicator",component:s,parameters:{layout:"centered",controls:{include:["value","label","variant"]},docs:{description:{component:"Use a warning dot for missing information. On a settings button, describe the warning on the button and omit the dot label so the warning is announced once."}}},args:{value:3,label:"3 unread messages"},argTypes:{value:{control:{type:"select",labels:{false:"Hidden",true:"Dot"}},options:[!1,1,3,12,"99+",!0]},label:{control:"text"},variant:{control:"select",options:["primary","secondary","warning","positive"],if:{arg:"value",eq:!0},description:"Warning and positive are available for dots only."}}},a={},r={args:{value:!0,label:"New activity"}},e={parameters:{controls:{include:["label"]}},args:{value:!0,variant:"warning",label:"Missing label settings"}},n={args:{value:"99+",label:"More than 99 unread messages"}},t={parameters:{controls:{include:["label","ring"]}},args:{variant:"positive",value:!0,ring:!0,label:"Published"}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...e.parameters?.docs?.source},description:{story:"Name the warning here only when the parent control does not already describe it.",...e.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    value: "99+",
    label: "More than 99 unread messages"
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["label", "ring"]
    }
  },
  args: {
    variant: "positive",
    value: true,
    ring: true,
    label: "Published"
  }
}`,...t.parameters?.docs?.source}}};const p=["Playground","Dot","WarningDot","CompactText","PositiveDot"];export{n as CompactText,r as Dot,a as Playground,t as PositiveDot,e as WarningDot,p as __namedExportsOrder,d as default};
