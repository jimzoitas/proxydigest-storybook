import{j as i,r as m}from"./iframe-Tsz3BOw7.js";import{S as l,F as p}from"./single-choice-filter-C_cadRVU.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-COs-pw4V.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-yedwOhjP.js";import"./createLucideIcon-BvhwlY7g.js";import"./AccordionPanel-DJW99d4x.js";import"./useControlled-Crbd7CGw.js";import"./useIsoLayoutEffect-B_YpnRto.js";import"./useRenderElement-BbCd1vm-.js";import"./CompositeList-ZHMjuPOc.js";import"./useCompositeListItem-DkKNI6Hh.js";import"./useBaseUiId-Cxw_7qiq.js";import"./reason-parts-BfeavavP.js";import"./useCollapsiblePanel-yfotGEhP.js";import"./useTransitionStatus-GdEYdZ1o.js";import"./useAnimationFrame-DOdk_pzn.js";import"./useOnMount-CIIQdyk_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-_J6mcVv4.js";import"./useValueAsRef-CndMdOGW.js";import"./useOpenChangeComplete-DOdduOGy.js";import"./index-C0CxQZbJ.js";import"./index-pHsHdOw1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-8UQxj3_f.js";import"./RadioGroup-CiXl7j8a.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CPl_iUvt.js";import"./CompositeRoot-Ceb1Wq6M.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BwTMCTbf.js";import"./CompositeItem-C_pwCR8c.js";import"./useCompositeItem-B0b9DToE.js";import"./FieldItemContext-BCiEWcSe.js";import"./useAriaLabelledBy-hctjqqwY.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-GyeQSsL6.js";import"./radio-group-CJDgDwmt.js";/* empty css                 */import"./check-DDPFHK2t.js";import"./circle-MvL8LAbW.js";import"./RadioIndicator-C1JRl9Fr.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
