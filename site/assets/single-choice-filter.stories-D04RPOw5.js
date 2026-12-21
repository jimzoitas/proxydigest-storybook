import{j as i,r as m}from"./iframe-Do6wR9px.js";import{S as l,F as p}from"./single-choice-filter-5ChDHY0i.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BSnLI3aI.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CE6-yUrd.js";import"./createLucideIcon-D9t0PjYw.js";import"./AccordionPanel-CSngy0lT.js";import"./useControlled-u83PrBwA.js";import"./useIsoLayoutEffect-BlxX8FXE.js";import"./useRenderElement-DuwmxAOI.js";import"./CompositeList-DPNNWsqS.js";import"./useCompositeListItem-DG8tJFke.js";import"./useBaseUiId-CvthjnWY.js";import"./reason-parts-Cj-xqvic.js";import"./useCollapsiblePanel-BtCZi72W.js";import"./useTransitionStatus-Bb1SU8Ep.js";import"./useAnimationFrame-C6dyqjbi.js";import"./useOnMount-C09pZT3V.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DqwDp3JN.js";import"./useValueAsRef-BtgWDiKF.js";import"./useOpenChangeComplete-D8yBsJiY.js";import"./index-5uq8aM0c.js";import"./index-CwveWABQ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-D1zZzXhi.js";import"./RadioGroup-BR_K72Gf.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BhXbTbDz.js";import"./CompositeRoot-BJDoj7XV.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-CtASsVIb.js";import"./CompositeItem-DXfKz00a.js";import"./useCompositeItem-DhjFI8zH.js";import"./FieldItemContext-C03kN-7r.js";import"./useAriaLabelledBy-D49w867D.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-klhZQKXS.js";import"./radio-group-Bj4SF4Ah.js";/* empty css                 */import"./check-BAtlRCo1.js";import"./circle-CwJ3Bhbq.js";import"./RadioIndicator-quKTWifz.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
