import{j as a,r as g}from"./iframe-DS38tlwA.js";import{c as m}from"./cn-M6QGW1UD.js";import{X as R}from"./x-DomQn2ce.js";/* empty css                      */import{L as k}from"./layers-BWifSMZM.js";import{B}from"./button-DG4ZlF34.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-B5f6it8c.js";import"./loader-circle-Cn1P_sLs.js";import"./sparkle-f_BflR4E.js";import"./plus-DJE7y1po.js";import"./sparkles-YyatQjZu.js";import"./indicator-kaZSzoLd.js";import"./Button-Dl31Z0Ob.js";import"./useButton-92HJYP5o.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D3-usqtk.js";import"./useRenderElement-DhT0WgEh.js";import"./formatErrorMessage-ChoxhDD1.js";function u({size:t="default",className:e,...o}){return a.jsx("span",{className:m("pf-selection-chip",e),"data-size":t,...o})}function v({className:t,type:e="button",...o}){return a.jsx("button",{className:m("pf-selection-chip-action",t),type:e,...o})}function y({className:t,...e}){return a.jsx(v,{className:m("pf-selection-chip-remove",t),...e,children:a.jsx(R,{"aria-hidden":"true"})})}u.__docgenInfo={description:"A selected value, with optional sibling actions. It is not a toggle button.",methods:[],displayName:"SelectionChip",props:{size:{required:!1,tsType:{name:"union",raw:'"default" | "small"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"small"'}]},description:"Default is 32px; small is 24px.",defaultValue:{value:'"default"',computed:!1}}}};v.__docgenInfo={description:"Optional value action; compose overlay triggers around this button.",methods:[],displayName:"SelectionChipAction",props:{type:{defaultValue:{value:'"button"',computed:!1},required:!1}}};y.__docgenInfo={description:"Separate removal action: never nest it inside the value action.",methods:[],displayName:"SelectionChipRemove",props:{"aria-label":{required:!0,tsType:{name:"string"},description:'Identify the value being removed, e.g. "Remove Oat drinks".'}}};const{expect:n,userEvent:i,within:O}=__STORYBOOK_MODULE_TEST__;function p({size:t,label:e,showIcon:o,interactive:s,removable:x,disabled:b}){const[f,h]=g.useState(!0),[w,S]=g.useState(!1);return a.jsxs("div",{className:"pf-badge-story-row",children:[f?a.jsxs(u,{size:t,children:[o&&a.jsx(k,{"aria-hidden":"true"}),s?a.jsx(v,{disabled:b,onClick:()=>S(!0),children:e}):e,x&&a.jsx(y,{disabled:b,"aria-label":`Remove ${e}`,onClick:()=>h(!1)})]}):a.jsx(B,{emphasis:"secondary",size:"small",onClick:()=>h(!0),children:"Restore selection"}),w&&f&&a.jsxs("span",{role:"status",children:["Opened ",e]})]})}const Y={title:"Components/Data Display/Selection Chip",component:u,tags:["autodocs"],parameters:{catalogueRuntime:"design-system",layout:"centered",controls:{include:["size","label","showIcon","interactive","removable","disabled"]},docs:{description:{component:"An already-selected metadata value in default (32px) and small (24px) sizes. The opaque neutral fill, clear border and contrasting text remain legible in light and dark schemes. SelectionChip is a span; optional SelectionChipAction and SelectionChipRemove are separate sibling buttons, so changing and removing a value never creates nested buttons. The host owns the selected value and callbacks. Use Filter Chip for a pressed or radio filter, and Badge for status/role labels."}}},args:{size:"default",label:"Oat drinks",showIcon:!0,interactive:!0,removable:!0,disabled:!1},argTypes:{size:{control:"inline-radio",options:["default","small"]},label:{control:"text",description:"Playground label; the component accepts children."},showIcon:{control:"boolean",description:"Playground composition of a decorative leading icon."},interactive:{control:"boolean",description:"Compose a separate SelectionChipAction for the value."},removable:{control:"boolean",description:"Compose SelectionChipRemove with a value-specific accessible name."},disabled:{control:"boolean",description:"Disable each composed action; static value labels stay readable."}},render:t=>a.jsx(p,{...t},t.label)},r={},l={render:t=>a.jsxs("div",{className:"pf-badge-story-row",children:[a.jsx(p,{...t,size:"default",label:"Default selection"}),a.jsx(p,{...t,size:"small",label:"Small selection"})]})},c={play:async({canvasElement:t})=>{const e=O(t),o=e.getByRole("button",{name:"Oat drinks"}),s=e.getByRole("button",{name:"Remove Oat drinks"});await n(o.contains(s)).toBe(!1),o.focus(),await i.keyboard("{Enter}"),await n(e.getByRole("status")).toHaveTextContent("Opened Oat drinks"),await i.tab(),await n(s).toHaveFocus(),await i.keyboard(" "),await n(e.queryByRole("button",{name:"Oat drinks"})).not.toBeInTheDocument(),await i.click(e.getByRole("button",{name:"Restore selection"})),await n(e.getByRole("button",{name:"Oat drinks"})).toBeVisible()}},d={};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-badge-story-row">
      <SelectionExample {...args} size="default" label="Default selection" />
      <SelectionExample {...args} size="small" label="Small selection" />
    </div>
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const action = canvas.getByRole("button", {
      name: "Oat drinks"
    });
    const remove = canvas.getByRole("button", {
      name: "Remove Oat drinks"
    });
    await expect(action.contains(remove)).toBe(false);
    action.focus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("status")).toHaveTextContent("Opened Oat drinks");
    await userEvent.tab();
    await expect(remove).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(canvas.queryByRole("button", {
      name: "Oat drinks"
    })).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", {
      name: "Restore selection"
    }));
    await expect(canvas.getByRole("button", {
      name: "Oat drinks"
    })).toBeVisible();
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};const $=["Playground","Sizes","Actions","Anatomy"];export{c as Actions,d as Anatomy,r as Playground,l as Sizes,$ as __namedExportsOrder,Y as default};
