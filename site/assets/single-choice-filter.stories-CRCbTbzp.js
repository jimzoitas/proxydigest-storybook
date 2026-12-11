import{j as i,r as m}from"./iframe-B4BdfQBA.js";import{S as l,F as p}from"./single-choice-filter-Dv8Vk9LJ.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DYJsZKGF.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DEQqAdOO.js";import"./createLucideIcon-CzMKIvx-.js";import"./AccordionPanel-CGlTs2TV.js";import"./useControlled-zlDllrPw.js";import"./useIsoLayoutEffect-BJpzyjzQ.js";import"./useRenderElement-CVxfnyqj.js";import"./CompositeList-szyfOID_.js";import"./useCompositeListItem-MN-W6qhh.js";import"./useBaseUiId-BAnFmaxP.js";import"./reason-parts-B6X2HZDO.js";import"./useCollapsiblePanel-dHhWqDFP.js";import"./useTransitionStatus-Cr1CCw_v.js";import"./useAnimationFrame-B676us_p.js";import"./useOnMount-CW3Z-NzT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-C6gdyq4Y.js";import"./useValueAsRef-ClK0uMSB.js";import"./useOpenChangeComplete-CI5Ki2y6.js";import"./index-BQgveM4f.js";import"./index-50NGX1u8.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-ESafTFuD.js";import"./RadioIndicator-pMMUFwWm.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-DS0_ILxZ.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-Cse_7v6S.js";import"./useSetFieldFocused-D-IUPadv.js";import"./useValueChanged-DPB-_xZE.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-BNsCVSf8.js";import"./useCompositeItem-CRUVVbSb.js";import"./FieldItemContext-Btypblyk.js";import"./useAriaLabelledBy-whjQZGzT.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-C_jMHcMR.js";/* empty css                 */import"./check-CLOgDAO5.js";import"./circle-F1XGk-RX.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const pe=["Owner","RestoredSelection"];export{a as Owner,o as RestoredSelection,pe as __namedExportsOrder,me as default};
