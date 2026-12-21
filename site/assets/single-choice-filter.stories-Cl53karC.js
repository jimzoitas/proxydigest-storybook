import{j as i,r as m}from"./iframe-BShXrneM.js";import{S as l,F as p}from"./single-choice-filter-B-BM8o_B.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CUcitBOt.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-fRPNAHuw.js";import"./createLucideIcon-_ylqrHef.js";import"./AccordionPanel-DNFiMJXw.js";import"./useControlled-BcHCQBmm.js";import"./useIsoLayoutEffect-DVYm4xjf.js";import"./useRenderElement-DuMzNHJd.js";import"./CompositeList-B8wwYarY.js";import"./useCompositeListItem-BbhaLl3w.js";import"./useBaseUiId-8nHb-tA0.js";import"./reason-parts-BdeZAc8Z.js";import"./useCollapsiblePanel-DMNPiKcm.js";import"./useTransitionStatus-CxXVoRn0.js";import"./useAnimationFrame-CJbIQ794.js";import"./useOnMount-DeHNLZXd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DzScB44P.js";import"./useValueAsRef-DesQEiyj.js";import"./useOpenChangeComplete-DzRKlkcP.js";import"./index-By73rpy1.js";import"./index-wyukhVK-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-Dc0Vk7TR.js";import"./RadioGroup-Ci2o4Qpu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-W33P2VTE.js";import"./CompositeRoot-DUmNa7FY.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-XpQRyNOS.js";import"./CompositeItem-C0v8_wzw.js";import"./useCompositeItem-Bl2j2nvW.js";import"./FieldItemContext-DzXlk1q1.js";import"./useAriaLabelledBy-BcYk2GLZ.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Cp5AqgY1.js";import"./radio-group-CAa7LJAS.js";/* empty css                 */import"./check-d5vx4Kzv.js";import"./circle-BnL98BIT.js";import"./RadioIndicator-C8XK_y5Z.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
