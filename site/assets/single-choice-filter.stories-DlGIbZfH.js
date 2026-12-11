import{j as i,r as m}from"./iframe-zfeMCeQO.js";import{S as l,F as p}from"./single-choice-filter-Bns1iQEU.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CJSsK7uX.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CgpqBulm.js";import"./createLucideIcon-LTe-CWuo.js";import"./AccordionPanel-CAKUATWr.js";import"./useControlled-DZUA5LKl.js";import"./useIsoLayoutEffect-lsIT1VoJ.js";import"./useRenderElement-B6WIWWUA.js";import"./CompositeList-By54SWx-.js";import"./useCompositeListItem-CXrT60E3.js";import"./useBaseUiId-0ZuXUbBo.js";import"./reason-parts-B5PhrFQh.js";import"./useCollapsiblePanel-9DbhItl2.js";import"./useTransitionStatus-DV1Gu-C7.js";import"./useAnimationFrame-C2KrDMnx.js";import"./useOnMount-CDOjrfi0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DBmYEyHS.js";import"./useValueAsRef-75i4NIWf.js";import"./useOpenChangeComplete-C7-6S9NG.js";import"./index-DQ7cSNtn.js";import"./index-DgfIOGks.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CaWK90hu.js";import"./RadioIndicator-B242YQPu.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-DikDDbc-.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-BPYVrXcp.js";import"./useSetFieldFocused-C7oShL7-.js";import"./useValueChanged-Cgv0m62H.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-CAIxhZnq.js";import"./useCompositeItem-4e9KUSKZ.js";import"./FieldItemContext-BYQs_9Hy.js";import"./useAriaLabelledBy-CgKUbtrz.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-C8jwcBOj.js";/* empty css                 */import"./check-BOw2yYYC.js";import"./circle-BEW392iR.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
