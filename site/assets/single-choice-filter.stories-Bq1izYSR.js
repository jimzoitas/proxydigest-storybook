import{j as i,r as m}from"./iframe-D4Z_QVOC.js";import{S as l,F as p}from"./single-choice-filter-CZrIMq4R.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CeDvLCAZ.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-De4yM-hC.js";import"./createLucideIcon-0muDr7jN.js";import"./AccordionPanel-C6Qs8c6n.js";import"./useControlled-B9C9yobd.js";import"./useIsoLayoutEffect-ad5M-GzO.js";import"./useRenderElement-DVXTYfHt.js";import"./CompositeList-BWNRIClH.js";import"./useCompositeListItem-BkeLuVOP.js";import"./useBaseUiId-CkWcwYAh.js";import"./reason-parts-CR-pBi9O.js";import"./useCollapsiblePanel-CpQNCwEy.js";import"./useTransitionStatus-BQqR8Qdn.js";import"./useAnimationFrame-BV_rAwTi.js";import"./useOnMount-BYwP8m6E.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BuYKcg7G.js";import"./useValueAsRef-CnoJ6eq3.js";import"./useOpenChangeComplete-DAApeOQq.js";import"./index-CTjm8N94.js";import"./index-CF6xIeiT.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DoVOswW6.js";import"./RadioIndicator-BPEZkFtU.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-qSfvF2tg.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-ffBhbEfr.js";import"./useSetFieldFocused-BJXDANlU.js";import"./useValueChanged-B2lUPDPG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-CAj5Lxjk.js";import"./useCompositeItem-CNMpidh9.js";import"./FieldItemContext-00rdfN3f.js";import"./useAriaLabelledBy-CRFWckks.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-CX9UCkF_.js";/* empty css                 */import"./check-Bc9Sezrg.js";import"./circle-DJWJi3Yf.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
