import{j as i,r as m}from"./iframe-n_ScVHF3.js";import{S as l,F as p}from"./single-choice-filter-CjBE3orl.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BVAHnye5.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DZxOWalT.js";import"./createLucideIcon-D1HmzuNl.js";import"./AccordionPanel-BOOU8FXH.js";import"./useControlled-DzNxQxrt.js";import"./useIsoLayoutEffect-BZKGYXe5.js";import"./useRenderElement-C7hcBxpO.js";import"./CompositeList-DdlzO2sn.js";import"./useCompositeListItem-CgFo8bk9.js";import"./useBaseUiId-Dpnpus15.js";import"./reason-parts-CNCo8mYi.js";import"./useCollapsiblePanel-DYedMv37.js";import"./useTransitionStatus-q_lChy1m.js";import"./useAnimationFrame-D4Nu98MX.js";import"./useOnMount-Cw4jf3FR.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BBcPGpJf.js";import"./useValueAsRef-HRq-obav.js";import"./useOpenChangeComplete-D6-gflYs.js";import"./index-DD8GbDvT.js";import"./index-DsqXYM8e.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DDFxKfLq.js";import"./RadioGroup-rFgT3_a7.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-D8bygEfC.js";import"./CompositeRoot-CwW6b5Xr.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-IP5nSCl9.js";import"./CompositeItem-Dpgzry6V.js";import"./useCompositeItem-BrIV1K6U.js";import"./FieldItemContext-JRXEF6cY.js";import"./useAriaLabelledBy-CQ9Ca2Zo.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BKYJljo9.js";import"./radio-group-CFt5iolo.js";/* empty css                 */import"./check-CUiC3xyw.js";import"./circle-BC4bauHy.js";import"./RadioIndicator-CjueERWa.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
