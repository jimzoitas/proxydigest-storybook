import{j as i,r as m}from"./iframe-BGrzGH8q.js";import{S as l,F as p}from"./single-choice-filter-8Hd0ULqD.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BiuTcphT.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-D-RhzeD_.js";import"./createLucideIcon-Bo6E_Hfg.js";import"./AccordionPanel-zCLtrJil.js";import"./useControlled-b0ZehINh.js";import"./useIsoLayoutEffect-CYsOOd49.js";import"./useRenderElement-BBkIDt0X.js";import"./CompositeList-BFAu26g7.js";import"./useCompositeListItem-BWTvd20c.js";import"./useBaseUiId-CnGNlUKN.js";import"./reason-parts-N81TDxoK.js";import"./useCollapsiblePanel-DacwCzJN.js";import"./useTransitionStatus-CpIyT6SW.js";import"./useAnimationFrame-Cj_KPkJJ.js";import"./useOnMount-CIRf7aXT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DcIy0l5D.js";import"./useValueAsRef-C3ers6P_.js";import"./useOpenChangeComplete-CK2SU7J3.js";import"./index-DTyQGeuP.js";import"./index-C6L-0tFr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DoNw6nma.js";import"./RadioGroup-CoOMlUhb.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-IzjMkRH5.js";import"./CompositeRoot-DIRCG44W.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-3Z9vzXjs.js";import"./CompositeItem-BANM2Ago.js";import"./useCompositeItem-05r3ODE3.js";import"./FieldItemContext-Cj3_2wLs.js";import"./useAriaLabelledBy-mQYmlt0x.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Ba5YN2yE.js";import"./radio-group-kJ67iqOq.js";/* empty css                 */import"./check-BpCeTv2S.js";import"./circle-B7UHAP7V.js";import"./RadioIndicator-Dt419FD8.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "shared"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Shared with me"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear Owner filter"
    }));
    await expect(canvas.getByRole("radio", {
      name: "All"
    })).toBeChecked();
    await expect(canvas.getByRole("button", {
      name: "Owner"
    })).toHaveFocus();
  }
}`,...a.parameters?.docs?.source}}};const ce=["Owner","RestoredSelection"];export{o as Owner,a as RestoredSelection,ce as __namedExportsOrder,pe as default};
