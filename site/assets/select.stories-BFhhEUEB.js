import{cl as S,ao as d,j as e,ct as f,ap as x,aq as h,cu as i,S as w}from"./iframe-Dl1lDpzy.js";import{i as R}from"./input-sizes-Bw0A9CRA.js";import{S as j}from"./index-Cxnqj6w7.js";import{d as A}from"./catalog.examples-Nul9UNSY.js";import{I as C}from"./info-rupBc8VD.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BSELBa7P.js";import"./Indicator-B4a0lBmn.js";import"./loader-circle-Nde9cJwr.js";import"./input-C8Jgleae.js";import"./textarea-rhsJmV8-.js";import"./label-BP-CyVRA.js";import"./checkbox-DoW35lTr.js";import"./minus-D8gY9Q7x.js";import"./radio-group-EazDPLGI.js";import"./circle-CDbQ0yTh.js";import"./slider--VDGeyoz.js";import"./stringifyLocale-BMPUsiav.js";import"./card-DVqCrqZF.js";import"./badge-C_gh9Fxq.js";import"./alert-BRRv5eCp.js";import"./avatar-B4aLOOGx.js";import"./separator-B86NkOt7.js";import"./Separator-DTHddR52.js";import"./skeleton-Bv6B6lMS.js";import"./progress-DyqGmlHj.js";import"./tabs-BOvK65xF.js";import"./accordion-Xj1014La.js";import"./accordion-DObkRNFr.js";import"./useCollapsiblePanel-B_jgOLxt.js";import"./collapsible-xn5OXJtJ.js";import"./dialog-Bc3pQdT_.js";import"./overlay-dialog-BFwsuOBu.js";import"./sheet-BXvHeCVK.js";import"./alert-dialog-y_SZWPbJ.js";import"./hover-card-BEzW9itM.js";import"./dropdown-menu-lQucYkwu.js";import"./menu-dmM5Em3E.js";import"./chevron-right-BoGOSJYF.js";import"./context-menu-CcIrk2OC.js";import"./calendar-BhytOQZY.js";import"./chevron-left-Bqqyj8Pi.js";import"./resizable-B_NVzpQl.js";import"./use-mobile-9rIIVi9O.js";import"./grip-vertical-Cp8YKylH.js";import"./table-BqZG1QJT.js";import"./search-field-ezvuKQT2.js";import"./index.module-CdUWkv7M.js";const{expect:v,userEvent:m,within:u}=__STORYBOOK_MODULE_TEST__,E=[{value:"draft",label:"Draft"},{value:"ready",label:"Ready"},{value:"archived",label:"Archived",disable:!0}],we={title:"Components/Inputs/Select",id:"components-inputs-selection-select",component:d,subcomponents:{SelectDropdown:j,MultipleSelector:S},tags:["autodocs"],parameters:{layout:"padded",controls:{include:["variant","controlSize","appearance","label","labelPosition","prefix","suffix","error","errorMessage","readOnly","defaultValue","disabled","required","name"]},docs:{description:{component:'Select one value with a popup or choose several with search and removable chips. Both variants accept controlSize: xsmall (28px), small (32px), medium (36px) and regular (40px), with 4px corners at 28px, 6px at 32px and 8px at 36/40px, matching same-sized Buttons. The explicit variants default to medium. label and labelPosition place a label above, beside or visually hidden; prefixAdornment and suffixAdornment accept text or icons. error accepts a boolean or a visible message, with accessible invalid and description metadata. readOnly remains focusable and preserves form values while preventing opening, selection, typing, chip removal and clearing; disabled removes interaction. SelectTrigger appearance="ai" uses the established tinted assistant fill, pill shape and semibold label, with height still controlled by controlSize. The default appearance remains unchanged. For a single selection, compose SelectTrigger, SelectValue, SelectContent and SelectItem. value/onValueChange carry a string and defaultValue initializes uncontrolled selection. For multiple selection, pass variant="multiple", options and optional value/onChange carrying option objects. Chips can wrap onto additional lines. Multiple selection retains fixed and disabled options, groups, async search and creation. Existing SelectDropdown and MultipleSelector imports remain compatible.'}}},render:({prefix:a,suffix:n,error:t,errorMessage:r,label:g,appearance:y,...o})=>{const b={label:g||void 0,labelPosition:o.labelPosition,readOnly:o.readOnly,error:t?r||!0:!1,prefixAdornment:a==="text"?"Ref":a==="icon"?e.jsx(w,{}):void 0,suffixAdornment:n==="text"?"unit":n==="icon"?e.jsx(C,{}):void 0};return o.variant==="multiple"?e.jsx("div",{className:"pf-story-select-preview",children:e.jsx(d,{variant:"multiple",...b,controlSize:o.controlSize,disabled:o.disabled,options:E,placeholder:"Choose statuses",commandProps:{label:"Statuses"},inputProps:{"aria-label":g?void 0:"Statuses"}})}):e.jsx("div",{className:"pf-story-select-preview",children:e.jsxs(d,{...o,...b,children:[e.jsx(f,{appearance:y,"aria-label":g?void 0:"Status",children:e.jsx(x,{placeholder:"Choose status"})}),e.jsxs(h,{children:[e.jsx(i,{value:"draft",children:"Draft"}),e.jsx(i,{value:"ready",description:"Available for review",children:"Ready"}),e.jsx(i,{value:"archived",disabled:!0,children:"Archived"})]})]},o.defaultValue)})},args:{variant:"single",controlSize:"medium",defaultValue:"draft",disabled:!1,readOnly:!1,label:"",labelPosition:"top",prefix:"none",suffix:"none",error:!1,errorMessage:"Review this selection.",required:!1,name:"status"},argTypes:{variant:{control:"inline-radio",options:["single","multiple"]},appearance:{control:"inline-radio",options:["default","ai"],if:{arg:"variant",eq:"single"},description:"Single SelectTrigger appearance; AI uses shared Input tokens for the assistant selector."},controlSize:{control:"inline-radio",options:R},defaultValue:{control:"select",options:["draft","ready"],if:{arg:"variant",eq:"single"}},disabled:{control:"boolean"},readOnly:{control:"boolean"},label:{control:"text",description:"Empty keeps the existing placeholder-only field."},labelPosition:{control:"inline-radio",options:["top","left","hidden"]},prefix:{control:"inline-radio",options:["none","text","icon"],description:"Demo content passed to prefixAdornment."},suffix:{control:"inline-radio",options:["none","text","icon"],description:"Demo content passed to suffixAdornment."},error:{control:"boolean"},errorMessage:{control:"text",if:{arg:"error",eq:!0},description:"Visible message passed through the error prop; empty uses boolean invalid state."},required:{control:"boolean",if:{arg:"variant",eq:"single"}},name:{control:"text",if:{arg:"variant",eq:"single"}}}},l={},s={...A},c={play:async({canvasElement:a})=>{const t=u(a).getByRole("combobox");await m.click(t),await m.click(await u(document.body).findByRole("option",{name:/Ready/})),await v(t).toHaveTextContent("Ready")}},p={args:{variant:"single",appearance:"ai",controlSize:"small",label:"Agent",defaultValue:"draft"},render:({appearance:a,controlSize:n,disabled:t,readOnly:r})=>e.jsxs(d,{variant:"single",controlSize:n,disabled:t,readOnly:r,defaultValue:"formulation",children:[e.jsx(f,{appearance:a,"aria-label":"Agent",children:e.jsx(x,{})}),e.jsxs(h,{children:[e.jsx(i,{value:"formulation",children:"Formulation"}),e.jsx(i,{value:"feasibility",children:"Feasibility Report"}),e.jsx(i,{value:"regulatory",children:"Regulatory"})]})]}),play:async({canvasElement:a})=>{const t=u(a).getByRole("combobox",{name:"Agent"});await v(t).toHaveAttribute("data-appearance","ai"),await m.click(t);const r=u(a.ownerDocument.body);await m.click(await r.findByRole("option",{name:"Feasibility Report"})),await v(t).toHaveTextContent("Feasibility Report")}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  ...SelectChoices
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    await userEvent.click(trigger);
    await userEvent.click(await within(document.body).findByRole("option", {
      name: /Ready/
    }));
    await expect(trigger).toHaveTextContent("Ready");
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "single",
    appearance: "ai",
    controlSize: "small",
    label: "Agent",
    defaultValue: "draft"
  },
  render: ({
    appearance,
    controlSize,
    disabled,
    readOnly
  }) => <Select variant="single" controlSize={controlSize} disabled={disabled} readOnly={readOnly} defaultValue="formulation">
      <SelectTrigger appearance={appearance} aria-label="Agent">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="formulation">Formulation</SelectItem>
        <SelectItem value="feasibility">Feasibility Report</SelectItem>
        <SelectItem value="regulatory">Regulatory</SelectItem>
      </SelectContent>
    </Select>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox", {
      name: "Agent"
    });
    await expect(trigger).toHaveAttribute("data-appearance", "ai");
    await userEvent.click(trigger);
    const portal = within(canvasElement.ownerDocument.body);
    await userEvent.click(await portal.findByRole("option", {
      name: "Feasibility Report"
    }));
    await expect(trigger).toHaveTextContent("Feasibility Report");
  }
}`,...p.parameters?.docs?.source}}};const Re=["Playground","ExistingExample","ChooseAnOption","AISelector"];export{p as AISelector,c as ChooseAnOption,s as ExistingExample,l as Playground,Re as __namedExportsOrder,we as default};
