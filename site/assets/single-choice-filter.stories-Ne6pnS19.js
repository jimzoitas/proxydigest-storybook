import{j as i,r as m}from"./iframe-BMpJfKQF.js";import{S as l,F as p}from"./single-choice-filter-DLfnKqHA.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-dsFhrXtG.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DHh9gPoR.js";import"./createLucideIcon-0xnikPJF.js";import"./AccordionPanel-lwa_8cJ1.js";import"./useControlled-BxuIqtgl.js";import"./useIsoLayoutEffect-BNeuv6u9.js";import"./useRenderElement-DGLI-SKB.js";import"./CompositeList-5TgH7ifX.js";import"./useCompositeListItem-B61Yih1q.js";import"./useBaseUiId-V04snBY0.js";import"./reason-parts-Dmjqc6E2.js";import"./useCollapsiblePanel-CQlBwKsQ.js";import"./useTransitionStatus-BvU8I1xP.js";import"./useAnimationFrame-DZxbl1Fo.js";import"./useOnMount-BrM3B32C.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BcHCrjqM.js";import"./useValueAsRef-C6RIse4i.js";import"./useOpenChangeComplete-P2XnoD96.js";import"./index--fd1x6oB.js";import"./index-DiMbhs-C.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-D0vJOMvc.js";import"./RadioGroup-CwVBty9A.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CX6hwvHQ.js";import"./CompositeRoot-L_olI_8M.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BZElKkFa.js";import"./CompositeItem-lW2ixZFI.js";import"./useCompositeItem-DoS6KCOZ.js";import"./FieldItemContext-BKteh8gv.js";import"./useAriaLabelledBy-e66eo5ze.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CCBmQH1G.js";import"./radio-group-BRw2oxmG.js";/* empty css                 */import"./check-GWyjJljd.js";import"./circle-CuiLvlRy.js";import"./RadioIndicator-Dp4XxS65.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
