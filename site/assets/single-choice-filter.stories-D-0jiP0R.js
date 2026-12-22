import{j as i,r as m}from"./iframe-DS38tlwA.js";import{S as l,F as p}from"./single-choice-filter-V4ja5KjQ.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BtbuUrPK.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BP4c6Pew.js";import"./createLucideIcon-B5f6it8c.js";import"./AccordionPanel-Vottrj4v.js";import"./useControlled-CYCshRkf.js";import"./useIsoLayoutEffect-D3-usqtk.js";import"./useRenderElement-DhT0WgEh.js";import"./CompositeList-DGwT3WSt.js";import"./useCompositeListItem-CQX1mgg0.js";import"./useBaseUiId-CU9BbGyA.js";import"./reason-parts-8kWFBmGR.js";import"./useCollapsiblePanel-K75HAGyn.js";import"./useTransitionStatus-CPuZAShk.js";import"./useAnimationFrame-BboKuPlh.js";import"./useOnMount-Dd8B6dOM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Dzw9xdNq.js";import"./useValueAsRef-BtW20yCi.js";import"./useOpenChangeComplete-BH5pI6rK.js";import"./index-woNNJcVp.js";import"./index-BVyozNeY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-92HJYP5o.js";import"./RadioGroup-ai7npbB8.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-B4reVj6B.js";import"./CompositeRoot-DErK-vjE.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-C3_Dp3lr.js";import"./CompositeItem-BM22CNRe.js";import"./useCompositeItem-Cza5Vtq3.js";import"./FieldItemContext-CYJz9gLI.js";import"./useAriaLabelledBy-DGNUcd7F.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BPYmcgnx.js";import"./radio-group-CjiODoUz.js";/* empty css                 */import"./check-DBKwjzsb.js";import"./circle-C7G6jwmM.js";import"./RadioIndicator-GRvosIsV.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
