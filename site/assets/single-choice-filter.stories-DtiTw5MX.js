import{j as i,r as m}from"./iframe-CUHLA5n3.js";import{S as l,F as p}from"./single-choice-filter-CsYZhst3.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-B5mR_eYy.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DcoteXUe.js";import"./createLucideIcon-DR1t2LB9.js";import"./AccordionPanel-DZA0vqA-.js";import"./useControlled-BtZMFxGl.js";import"./useIsoLayoutEffect-BO2ESdjM.js";import"./useRenderElement-BE7jofem.js";import"./CompositeList-DcfJGvy-.js";import"./useCompositeListItem-DiaebNfb.js";import"./useBaseUiId-D5Z4rB7B.js";import"./reason-parts-CJH9feQU.js";import"./useCollapsiblePanel-PY4vhVnd.js";import"./useTransitionStatus-Di8tVzIZ.js";import"./useAnimationFrame-BLcQDv82.js";import"./useOnMount-CY5FIaQ3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DhqKD_6C.js";import"./useValueAsRef-BsIQv08l.js";import"./useOpenChangeComplete-N5270bBx.js";import"./index-B-bGIMrX.js";import"./index-DPIPaQ4b.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DXYqfqRo.js";import"./RadioGroup-B7a1nyXg.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BG-xgBWM.js";import"./CompositeRoot-O4kXlxcg.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-CVS1QAYF.js";import"./CompositeItem-CRV_HgKd.js";import"./useCompositeItem-CoShucMr.js";import"./FieldItemContext-561fCTj1.js";import"./useAriaLabelledBy-CRNDIAdk.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-qc7OSVBb.js";import"./radio-group-qn95qboC.js";/* empty css                 */import"./check-BUE_-PGu.js";import"./circle-I54_ab3K.js";import"./RadioIndicator-BsPf5Kzm.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
