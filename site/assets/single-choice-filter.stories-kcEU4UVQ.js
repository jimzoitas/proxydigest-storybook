import{j as i,r as m}from"./iframe--tQF9L0Q.js";import{S as l,F as p}from"./single-choice-filter-BZqEhf2k.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BtvWRxW3.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Hz9BIsUJ.js";import"./createLucideIcon-uVY4LbOK.js";import"./AccordionPanel-Dk3M0RWf.js";import"./useControlled-BqbDyJmB.js";import"./useIsoLayoutEffect-CECrRE43.js";import"./useRenderElement-DoyzuBCm.js";import"./CompositeList-YGM_Qnxx.js";import"./useCompositeListItem-BJPWc04z.js";import"./useBaseUiId-k_fz_SQe.js";import"./reason-parts-WXlEnI3Y.js";import"./useCollapsiblePanel-v98d6C1z.js";import"./useTransitionStatus-B48Rk3-o.js";import"./useAnimationFrame-DUdnO0Ie.js";import"./useOnMount-cEvhoCqE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BVc6vdA_.js";import"./useValueAsRef-BtZ-J0NF.js";import"./useOpenChangeComplete-DdfLAuKw.js";import"./index-DtGGPHrH.js";import"./index-DJPCl39Z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CfoydsCM.js";import"./RadioGroup-XK7FG2fm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-dV8nFdqz.js";import"./CompositeRoot-BjpABzf5.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-xm8TjQ1k.js";import"./CompositeItem-C8bLfEaX.js";import"./useCompositeItem--e6jVMyA.js";import"./FieldItemContext-CQzYIVgB.js";import"./useAriaLabelledBy-CkzhuM7y.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DeYQTMtY.js";import"./radio-group-DZCUCs7O.js";/* empty css                 */import"./check-Bh9CgBNs.js";import"./circle-D1CCT5uK.js";import"./RadioIndicator-PvPyhCOu.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
