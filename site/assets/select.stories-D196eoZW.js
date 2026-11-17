import{cl as S,ao as d,j as e,ct as f,ap as x,aq as h,cu as i,S as w}from"./iframe-BUYvqojb.js";import{i as R}from"./input-sizes-Bre4eUJ8.js";import{S as j}from"./index-CNsXMU5F.js";import{d as A}from"./catalog.examples-uC4bdQHe.js";import{I as C}from"./info-C0ASPgRd.js";import"./preload-helper-PPVm8Dsz.js";import"./button-E1P9U0l7.js";import"./Indicator-s8N6TCvb.js";import"./loader-circle-DGnXu8Am.js";import"./input-hpi2s7KK.js";import"./textarea-BfG51GQj.js";import"./label-D0aty6LX.js";import"./checkbox-CUwwtwtS.js";import"./minus-BrWs8s8L.js";import"./radio-group-BKScAL4d.js";import"./circle-BUHAxp54.js";import"./slider-Di4ct-pC.js";import"./stringifyLocale-BMPUsiav.js";import"./card-CZ-gSvQB.js";import"./badge-Cx_pE7N0.js";import"./alert-C8SZpS2s.js";import"./avatar-BpD1WJst.js";import"./separator-Dwk_2pS2.js";import"./Separator-QYl7fCgp.js";import"./skeleton-svpF5_iz.js";import"./progress-D7GcycCn.js";import"./tabs-B3GEtSng.js";import"./accordion-BRDE0EQU.js";import"./accordion-QlntDXNi.js";import"./useCollapsiblePanel-DgktAVh1.js";import"./collapsible-DzpN9VOt.js";import"./dialog-CUkse23B.js";import"./overlay-dialog-DlAH9sob.js";import"./sheet-BjvXOhzX.js";import"./alert-dialog-Ce7706rD.js";import"./hover-card-C1imsuhx.js";import"./dropdown-menu-C98lbUqj.js";import"./menu-CRzVkpHX.js";import"./chevron-right-Bp52iU-K.js";import"./context-menu-B1Yg3yLE.js";import"./calendar-DxEYBShg.js";import"./chevron-left-sdWvZwMU.js";import"./resizable-kPIzhQqZ.js";import"./use-mobile-9YnURjwY.js";import"./grip-vertical-DvDEcdFd.js";import"./table-D2RCl6Qv.js";import"./search-field-DJuMOTnx.js";import"./index.module-Qu6aMwLF.js";const{expect:v,userEvent:m,within:u}=__STORYBOOK_MODULE_TEST__,E=[{value:"draft",label:"Draft"},{value:"ready",label:"Ready"},{value:"archived",label:"Archived",disable:!0}],we={title:"Components/Inputs/Select",id:"components-inputs-selection-select",component:d,subcomponents:{SelectDropdown:j,MultipleSelector:S},tags:["autodocs"],parameters:{layout:"padded",controls:{include:["variant","controlSize","appearance","label","labelPosition","prefix","suffix","error","errorMessage","readOnly","defaultValue","disabled","required","name"]},docs:{description:{component:'Select one value with a popup or choose several with search and removable chips. Both variants accept controlSize: xsmall (28px), small (32px), medium (36px) and regular (40px), with 4px corners at 28px, 6px at 32px and 8px at 36/40px, matching same-sized Buttons. The explicit variants default to medium. label and labelPosition place a label above, beside or visually hidden; prefixAdornment and suffixAdornment accept text or icons. error accepts a boolean or a visible message, with accessible invalid and description metadata. readOnly remains focusable and preserves form values while preventing opening, selection, typing, chip removal and clearing; disabled removes interaction. SelectTrigger appearance="ai" uses the established tinted assistant fill, pill shape and semibold label, with height still controlled by controlSize. The default appearance remains unchanged. For a single selection, compose SelectTrigger, SelectValue, SelectContent and SelectItem. value/onValueChange carry a string and defaultValue initializes uncontrolled selection. For multiple selection, pass variant="multiple", options and optional value/onChange carrying option objects. Chips can wrap onto additional lines. Multiple selection retains fixed and disabled options, groups, async search and creation. Existing SelectDropdown and MultipleSelector imports remain compatible.'}}},render:({prefix:a,suffix:n,error:t,errorMessage:r,label:g,appearance:y,...o})=>{const b={label:g||void 0,labelPosition:o.labelPosition,readOnly:o.readOnly,error:t?r||!0:!1,prefixAdornment:a==="text"?"Ref":a==="icon"?e.jsx(w,{}):void 0,suffixAdornment:n==="text"?"unit":n==="icon"?e.jsx(C,{}):void 0};return o.variant==="multiple"?e.jsx("div",{className:"pf-story-select-preview",children:e.jsx(d,{variant:"multiple",...b,controlSize:o.controlSize,disabled:o.disabled,options:E,placeholder:"Choose statuses",commandProps:{label:"Statuses"},inputProps:{"aria-label":g?void 0:"Statuses"}})}):e.jsx("div",{className:"pf-story-select-preview",children:e.jsxs(d,{...o,...b,children:[e.jsx(f,{appearance:y,"aria-label":g?void 0:"Status",children:e.jsx(x,{placeholder:"Choose status"})}),e.jsxs(h,{children:[e.jsx(i,{value:"draft",children:"Draft"}),e.jsx(i,{value:"ready",description:"Available for review",children:"Ready"}),e.jsx(i,{value:"archived",disabled:!0,children:"Archived"})]})]},o.defaultValue)})},args:{variant:"single",controlSize:"medium",defaultValue:"draft",disabled:!1,readOnly:!1,label:"",labelPosition:"top",prefix:"none",suffix:"none",error:!1,errorMessage:"Review this selection.",required:!1,name:"status"},argTypes:{variant:{control:"inline-radio",options:["single","multiple"]},appearance:{control:"inline-radio",options:["default","ai"],if:{arg:"variant",eq:"single"},description:"Single SelectTrigger appearance; AI uses shared Input tokens for the assistant selector."},controlSize:{control:"inline-radio",options:R},defaultValue:{control:"select",options:["draft","ready"],if:{arg:"variant",eq:"single"}},disabled:{control:"boolean"},readOnly:{control:"boolean"},label:{control:"text",description:"Empty keeps the existing placeholder-only field."},labelPosition:{control:"inline-radio",options:["top","left","hidden"]},prefix:{control:"inline-radio",options:["none","text","icon"],description:"Demo content passed to prefixAdornment."},suffix:{control:"inline-radio",options:["none","text","icon"],description:"Demo content passed to suffixAdornment."},error:{control:"boolean"},errorMessage:{control:"text",if:{arg:"error",eq:!0},description:"Visible message passed through the error prop; empty uses boolean invalid state."},required:{control:"boolean",if:{arg:"variant",eq:"single"}},name:{control:"text",if:{arg:"variant",eq:"single"}}}},l={},s={...A},c={play:async({canvasElement:a})=>{const t=u(a).getByRole("combobox");await m.click(t),await m.click(await u(document.body).findByRole("option",{name:/Ready/})),await v(t).toHaveTextContent("Ready")}},p={args:{variant:"single",appearance:"ai",controlSize:"small",label:"Agent",defaultValue:"draft"},render:({appearance:a,controlSize:n,disabled:t,readOnly:r})=>e.jsxs(d,{variant:"single",controlSize:n,disabled:t,readOnly:r,defaultValue:"formulation",children:[e.jsx(f,{appearance:a,"aria-label":"Agent",children:e.jsx(x,{})}),e.jsxs(h,{children:[e.jsx(i,{value:"formulation",children:"Formulation"}),e.jsx(i,{value:"feasibility",children:"Feasibility Report"}),e.jsx(i,{value:"regulatory",children:"Regulatory"})]})]}),play:async({canvasElement:a})=>{const t=u(a).getByRole("combobox",{name:"Agent"});await v(t).toHaveAttribute("data-appearance","ai"),await m.click(t);const r=u(a.ownerDocument.body);await m.click(await r.findByRole("option",{name:"Feasibility Report"})),await v(t).toHaveTextContent("Feasibility Report")}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
