import{j as i,r as m}from"./iframe-BPGouvLw.js";import{S as l,F as p}from"./single-choice-filter-ClnC-vcf.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BJwR1yOw.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-z3J4g9DC.js";import"./createLucideIcon-CHu2mqGg.js";import"./AccordionPanel-B8O59-m0.js";import"./useControlled-z-oxjvbI.js";import"./useIsoLayoutEffect-Dx9FNnYd.js";import"./useRenderElement-BbhTPWob.js";import"./CompositeList-lyVBmlvy.js";import"./useCompositeListItem-DhUBEqx5.js";import"./useBaseUiId-BfYoEHC1.js";import"./reason-parts-DeNH6qh5.js";import"./useCollapsiblePanel-B6joUa8J.js";import"./useTransitionStatus-DszJV1Uw.js";import"./useAnimationFrame-BhPbIPxK.js";import"./useOnMount-CZ9jfaz0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CNmWIG4t.js";import"./useValueAsRef-DLcJ6GLm.js";import"./useOpenChangeComplete-CTcHSCpk.js";import"./index-BcRuAIKh.js";import"./index-auf59AFv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BcBEsQqy.js";import"./RadioGroup-Dk3kb8L8.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CCMLDw1k.js";import"./CompositeRoot-i0rS0DS3.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-Cg4h4JR4.js";import"./CompositeItem-CR0YETTH.js";import"./useCompositeItem-D1HrBbLf.js";import"./FieldItemContext-CEFmgaKc.js";import"./useAriaLabelledBy-vE7EDOeB.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-I8Bpo_Wk.js";import"./radio-group-N3cL4q-E.js";/* empty css                 */import"./check-DYQ-poKQ.js";import"./circle-CQcpW0yb.js";import"./RadioIndicator-C9yuM1B_.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
