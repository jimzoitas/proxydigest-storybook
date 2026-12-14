import{j as i,r as m}from"./iframe-DjqVkIGm.js";import{S as l,F as p}from"./single-choice-filter-DT7tHFQm.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-B7W0Vdny.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DggGe_Cc.js";import"./createLucideIcon-DKsQdsZT.js";import"./AccordionPanel-D6fT07UJ.js";import"./useControlled-B1JMmoOq.js";import"./useIsoLayoutEffect-DeabOPtx.js";import"./useRenderElement-U_wjagRk.js";import"./CompositeList-Brk_7cdS.js";import"./useCompositeListItem-DeBelgjw.js";import"./useBaseUiId-B3pu0KQR.js";import"./reason-parts-CRI5ejSJ.js";import"./useCollapsiblePanel-Cb69Szkw.js";import"./useTransitionStatus-CrKzSSHL.js";import"./useAnimationFrame-BpTrMx31.js";import"./useOnMount-DHidAWzD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-B4wAF9xm.js";import"./useValueAsRef-CI0Rt5Hp.js";import"./useOpenChangeComplete-HnBiRmoV.js";import"./index-DZECthBy.js";import"./index-Dwiwsi9P.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-4NjYlnvQ.js";import"./RadioGroup-DMe-R8n8.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CIw19ChY.js";import"./CompositeRoot-Cas7tgk0.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-wrkiSe6i.js";import"./CompositeItem-Da5TEp6k.js";import"./useCompositeItem-BuByll4J.js";import"./FieldItemContext-CA8qzs3x.js";import"./useAriaLabelledBy-BcCrYz8K.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BQEGzuuh.js";import"./radio-group-BpPjN0Rj.js";/* empty css                 */import"./check-iYw0pQY0.js";import"./circle-D05WD7di.js";import"./RadioIndicator-GoEgzCwa.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
