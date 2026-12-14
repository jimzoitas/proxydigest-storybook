import{j as e,r as p}from"./iframe-C1Uw95A1.js";import{T as H}from"./index-BYWWclzr.js";import{B as r}from"./button-D8wX_hA3.js";import{I as m}from"./input-90Bk8ZCU.js";import{T as I}from"./textarea-CC7C1Sit.js";import{S as B,F as N}from"./Text-E3MQ5RxM.js";import{C as S,a as F,b as l,c as f,d as O,e as E,f as V}from"./index-BkIcocpF.js";import{C as k}from"./chef-hat-C0gA5Qyp.js";import{L as R}from"./layers-Ca1mwF5X.js";import{U as _}from"./upload-D0WWzM0Y.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BWbu6BcV.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Dux2WYMv.js";import"./x-Cx08cQLX.js";import"./createLucideIcon-Behdp28i.js";import"./useRender-9fAATvTv.js";import"./useRenderElement-BOUFbijY.js";import"./search-loB0_jHg.js";import"./input-Rt98FfU2.js";import"./Input-BsMvpyeA.js";import"./useIsoLayoutEffect-DrDra11v.js";import"./useTimeout-X1k4Gz3G.js";import"./useOnMount-DED4UvvB.js";import"./useSetFieldFocused-DmUMuBtn.js";import"./useBaseUiId-BuWQ5Vuy.js";import"./reason-parts-Da4ugyFp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B4564Drt.js";import"./floating-BNEmHnI0.js";import"./check-Ce7k_zFk.js";import"./chevron-down-B99tFxzd.js";import"./useControlled-B3qBPoFO.js";import"./ListboxSeparator-BXF2SJVz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-B-qBMgBz.js";import"./useOpenChangeComplete-DprqEofd.js";import"./index-5uKgLwjo.js";import"./index-tgteNIpd.js";import"./useAnimationFrame-DjtJ4hrV.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-dJDRFHGX.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D1xJF7LW.js";import"./with-selector-fInYX0zH.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-AQJM7ORl.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-5KZFP1tu.js";import"./getHighlightReason-B9SAyDNJ.js";import"./getPseudoElementBounds-BrWefNlj.js";import"./serializeValue-B8e3iXO-.js";import"./filter-B9PIA_rD.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-9C5GqBLe.js";import"./DirectionContext-D6dMjFm_.js";import"./useTypeahead-C-_OPSMq.js";import"./CompositeList-BPlJJpHB.js";import"./useCompositeListItem-CywxFNcW.js";import"./useButton-BXGsF3da.js";import"./inertValue-DVYPDurk.js";import"./usePositioner-D_b19J2T.js";import"./useAnchoredPopupScrollLock-DkAJP2Bf.js";import"./useInitialLiveRegionTextMutation-ByFtTW6t.js";import"./index-B8k91cqS.js";import"./slot-BP4vkAEF.js";import"./Indicator-ByB4hMYa.js";import"./cn-a2cGjBH1.js";import"./Button-DQ27z6V7.js";import"./loader-circle-DZecxWDn.js";import"./field-presentation-4IXZOhKN.js";/* empty css                    */import"./useTranslation-5OK_vfrg.js";import"./stepper-QOvj2QxD.js";import"./indicator-BE0P61KY.js";import"./text-D7K9PXt7.js";import"./chevron-right-DDfC18SR.js";import"./icon-BRwHVv12.js";import"./circle-alert-CveWZ-VJ.js";const{expect:o,userEvent:s,within:d}=__STORYBOOK_MODULE_TEST__;function w({workspace:n=!1}){const[t,i]=p.useState("details"),[c,a]=p.useState("single"),[u,C]=p.useState("");return e.jsx(S,{title:"Create a new recipe",icon:k,width:n?"workspace":"form",activeStep:t,onStepChange:i,steps:[{id:"details",title:"Recipe details",description:"Name and recipe type"},{id:"specs",title:"Recipe specs",description:"Targets and requirements",disabled:!u},{id:"build",title:"Formula & Process",description:"Ingredients and processing",disabled:!u}],actions:e.jsxs(e.Fragment,{children:[e.jsx(r,{variant:"ghost",onClick:()=>{i("details"),C("")},children:"Cancel"}),e.jsx(r,{disabled:!u,onClick:()=>i(t==="details"?"specs":"build"),children:"Continue"})]}),children:n?e.jsx(F,{navigation:e.jsxs(B,{children:[e.jsx(r,{variant:"ghost",children:"Overview"}),e.jsx(r,{variant:"ghost",children:"Dough"}),e.jsx(r,{variant:"ghost",children:"Filling"}),e.jsx(r,{variant:"ghost",children:"Assembly"})]}),children:e.jsx(l,{title:"Dough",icon:k,children:e.jsx(m,{label:"Component name",defaultValue:"Dough"})})}):t==="details"?e.jsxs(B,{children:[e.jsxs(N,{wrap:!0,children:[e.jsx(f,{value:"single",selected:c==="single",onSelect:a,title:"Single recipe",description:"One formula and its processing steps."}),e.jsx(f,{value:"multi",selected:c==="multi",onSelect:a,title:"Multicomponent recipe",description:"Combine recipes and define their assembly."})]}),e.jsx(l,{title:"Recipe details",icon:R,children:e.jsxs(B,{children:[e.jsx(m,{label:"Name",value:u,onChange:T=>C(T.target.value)}),e.jsx(I,{label:"Description"})]})})]}):e.jsx(l,{title:t==="specs"?"Recipe specs":"Formula & Process",children:e.jsx("p",{children:"The application supplies its specification or formula editor here."})})})}const ht={title:"Patterns/Creation Page",component:S,args:{title:"Create a new recipe",children:null},parameters:{layout:"fullscreen",docs:{description:{component:"Shared creation shell with one action header, numbered step navigation, a constrained form, and an optional component workspace. Callers own data, validation and saving; nested controls keep their own tokens."}}},render:()=>e.jsx(w,{})},g={play:async({canvasElement:n})=>{const t=d(n),i=d(t.getByRole("navigation",{name:"Creation steps"})),c=i.getByRole("button",{name:"Recipe specs"});o(c).toBeDisabled(),o(t.getByRole("button",{name:"Continue"})).toBeDisabled(),await s.type(t.getByRole("textbox",{name:"Name"}),"Example recipe"),await s.click(t.getByRole("button",{name:/^Multicomponent recipe/})),await s.click(t.getByRole("button",{name:"Continue"})),o(t.getByRole("heading",{name:"Recipe specs"})).toBeVisible(),o(c).toHaveAttribute("aria-current","step");const a=i.getByRole("button",{name:"Recipe details"});o(a).toHaveAccessibleDescription(/completed/i),await s.click(a),o(t.getByRole("textbox",{name:"Name"})).toHaveValue("Example recipe")}},x={render:()=>e.jsx(w,{workspace:!0})},h={render:()=>e.jsx(w,{})},A=[{id:"batch",title:"Batch details",description:"Name and tags"},{id:"documents",title:"Ingredients and documents",description:"Names and source files"},{id:"enrichment",title:"Enrichment settings",description:"Choose ingredients"},{id:"review",title:"Ingredient details",description:"Review recorded values",disabled:!0},{id:"import",title:"Ready to ingest",description:"Confirm the batch",disabled:!0}];function D(){const[n,t]=p.useState("enrichment"),[i,c]=p.useState(["Spring"]);return e.jsx(S,{title:"Ingredient import",stepLayout:"scroll",icon:_,iconAppearance:"filled",headingLayout:n==="batch"?"default":"fields",headingContent:n==="batch"?void 0:e.jsx(O,{primary:e.jsx(m,{"aria-label":"Batch name",defaultValue:"Spring ingredients"}),secondary:e.jsx(H,{label:"Batch tags",value:i,onChange:c,createLabel:a=>"Create "+a,removeLabel:a=>"Remove "+a,placeholder:"Add tag",appearance:"borderless"}),action:null}),steps:A,activeStep:n,onStepChange:t,width:"workspace",children:e.jsx(l,{title:A.find(a=>a.id===n)?.title??"",children:n==="batch"&&e.jsx(m,{label:"Batch name",defaultValue:"Spring ingredients"})})})}const b={globals:{viewport:{value:"mobile1",isRotated:!1}},render:()=>e.jsx(D,{}),play:async({canvasElement:n})=>{const t=d(d(n).getByRole("navigation",{name:"Creation steps"}));await o(t.getByRole("button",{name:"Enrichment settings"})).toHaveAttribute("aria-current","step"),await o(t.getByRole("button",{name:"Ready to ingest"})).toBeDisabled();const i=t.getByRole("button",{name:"Ingredients and documents"});await s.click(i),await o(i).toHaveAttribute("aria-current","step")}},y={render:()=>e.jsx(D,{})};function P(){const[n,t]=p.useState(!0);return e.jsxs(S,{title:"New project",icon:R,iconAppearance:"filled",actions:e.jsx(r,{children:"Create"}),children:[e.jsx(l,{title:"Project details",icon:R,appearance:"setup",iconTone:"info",contentAlign:"title",children:e.jsx(m,{label:"Name"})}),e.jsxs(l,{title:"Project setup",icon:R,appearance:"setup",iconTone:"purple",children:[e.jsx(E,{title:"AI instructions",description:"Standing guidance for this project.",open:n,onOpenChange:t,children:e.jsx(I,{label:"Instruction"})}),e.jsx(E,{title:"Project target specs",description:"Starting targets for new recipes.",open:!0,onOpenChange:()=>{},children:e.jsx(V,{description:"No specifications selected.",actions:e.jsxs(e.Fragment,{children:[e.jsx(r,{variant:"outline",children:"Create new"}),e.jsx(r,{children:"Copy existing"})]})})})]})]})}const v={render:()=>e.jsx(P,{}),play:async({canvasElement:n})=>{const t=d(n);await s.type(t.getByRole("textbox",{name:"Instruction"}),"Use approved ingredients"),await s.click(t.getByRole("button",{name:"AI instructions"})),o(t.queryByRole("textbox",{name:"Instruction"})).not.toBeInTheDocument(),await s.click(t.getByRole("button",{name:"AI instructions"})),o(t.getByRole("textbox",{name:"Instruction"})).toHaveValue("Use approved ingredients")}},j={render:()=>e.jsx(P,{})};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const steps = within(c.getByRole("navigation", {
      name: "Creation steps"
    }));
    const specs = steps.getByRole("button", {
      name: "Recipe specs"
    });
    expect(specs).toBeDisabled();
    expect(c.getByRole("button", {
      name: "Continue"
    })).toBeDisabled();
    await userEvent.type(c.getByRole("textbox", {
      name: "Name"
    }), "Example recipe");
    await userEvent.click(c.getByRole("button", {
      name: /^Multicomponent recipe/
    }));
    await userEvent.click(c.getByRole("button", {
      name: "Continue"
    }));
    expect(c.getByRole("heading", {
      name: "Recipe specs"
    })).toBeVisible();
    expect(specs).toHaveAttribute("aria-current", "step");
    const details = steps.getByRole("button", {
      name: "Recipe details"
    });
    expect(details).toHaveAccessibleDescription(/completed/i);
    await userEvent.click(details);
    expect(c.getByRole("textbox", {
      name: "Name"
    })).toHaveValue("Example recipe");
  }
}`,...g.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <Example workspace />
}`,...x.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <Example />
}`,...h.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: "mobile1",
      isRotated: false
    }
  },
  render: () => <ScrollStepsExample />,
  play: async ({
    canvasElement
  }) => {
    const rail = within(within(canvasElement).getByRole("navigation", {
      name: "Creation steps"
    }));
    await expect(rail.getByRole("button", {
      name: "Enrichment settings"
    })).toHaveAttribute("aria-current", "step");
    await expect(rail.getByRole("button", {
      name: "Ready to ingest"
    })).toBeDisabled();
    const reached = rail.getByRole("button", {
      name: "Ingredients and documents"
    });
    await userEvent.click(reached);
    await expect(reached).toHaveAttribute("aria-current", "step");
  }
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <ScrollStepsExample />
}`,...y.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <SetupExample />,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.type(c.getByRole("textbox", {
      name: "Instruction"
    }), "Use approved ingredients");
    await userEvent.click(c.getByRole("button", {
      name: "AI instructions"
    }));
    expect(c.queryByRole("textbox", {
      name: "Instruction"
    })).not.toBeInTheDocument();
    await userEvent.click(c.getByRole("button", {
      name: "AI instructions"
    }));
    expect(c.getByRole("textbox", {
      name: "Instruction"
    })).toHaveValue("Use approved ingredients");
  }
}`,...v.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <SetupExample />
}`,...j.parameters?.docs?.source}}};const bt=["Playground","ComponentWorkspace","FormAnatomy","ScrollableSteps","ScrollableStepsAnatomy","ProjectSetup","ProjectSetupAnatomy"];export{x as ComponentWorkspace,h as FormAnatomy,g as Playground,v as ProjectSetup,j as ProjectSetupAnatomy,b as ScrollableSteps,y as ScrollableStepsAnatomy,bt as __namedExportsOrder,ht as default};
