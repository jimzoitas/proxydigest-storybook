import{j as i,r as m}from"./iframe-Cq0FzqGP.js";import{S as l,F as p}from"./single-choice-filter-WuaQdxpS.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-D4DCbf_L.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Cz90F_PP.js";import"./createLucideIcon-CPHZC6SH.js";import"./AccordionPanel-BQyJVv5l.js";import"./useControlled-C6cIpFJY.js";import"./useIsoLayoutEffect-BzpyiqH4.js";import"./useRenderElement-CPc6_VJv.js";import"./CompositeList-voR7JET7.js";import"./useCompositeListItem-LOf3FlHC.js";import"./useBaseUiId-PS4GeQJ1.js";import"./reason-parts--n9IShq8.js";import"./useCollapsiblePanel-D9RdJ0oP.js";import"./useTransitionStatus-ByQ7zztp.js";import"./useAnimationFrame-B4vwVrUK.js";import"./useOnMount-DJ79A94A.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-4ELH1jn1.js";import"./useValueAsRef-hTvDnzf6.js";import"./useOpenChangeComplete-7y5DLATX.js";import"./index-DyMwBoYK.js";import"./index-8IVUTq3J.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BRGtowih.js";import"./RadioGroup-CmxlSuyH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-C44-zCas.js";import"./CompositeRoot-D99TD8j0.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BrHa6tvj.js";import"./CompositeItem-BLQ88fSO.js";import"./useCompositeItem-v3wmHjfv.js";import"./FieldItemContext-64Qq4NRY.js";import"./useAriaLabelledBy-D84opIvT.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-0OV5UAxp.js";import"./radio-group-BWiCB4I7.js";/* empty css                 */import"./check-CxJCr3tE.js";import"./circle-ButqzJfc.js";import"./RadioIndicator-BTzZ1rKZ.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
