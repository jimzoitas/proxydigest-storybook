import{j as i,r as m}from"./iframe-D0h-Lk4s.js";import{S as l,F as p}from"./single-choice-filter-KMoCQDK3.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DNh4IzVJ.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Djy4pqhD.js";import"./createLucideIcon-DEfDk85x.js";import"./AccordionPanel-CHlhVH5S.js";import"./useControlled-BQWaCWp_.js";import"./useIsoLayoutEffect-WUPvh0Ph.js";import"./useRenderElement-CcssmKdt.js";import"./CompositeList-C-BrJk4M.js";import"./useCompositeListItem-bDQPjaaA.js";import"./useBaseUiId-DrfP4AgD.js";import"./reason-parts-B6BVsKkQ.js";import"./useCollapsiblePanel-BVIs-MKB.js";import"./useTransitionStatus-5hb4MVmn.js";import"./useAnimationFrame-BPp2FDYA.js";import"./useOnMount-BICXmG-Z.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Btor2Azf.js";import"./useValueAsRef-Bo2we98T.js";import"./useOpenChangeComplete-C_u2f84C.js";import"./index-DlAkHyxs.js";import"./index-D6OWfgnc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-aMJKXEgi.js";import"./RadioGroup-DlqOzXLT.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-COZbJbno.js";import"./CompositeRoot-D9YqcKVI.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BnhcD8W2.js";import"./CompositeItem-Ba7vGxW2.js";import"./useCompositeItem-dNdYsHgr.js";import"./FieldItemContext-DSyru1YD.js";import"./useAriaLabelledBy-Dw7MUeOE.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BNMBYvk0.js";import"./radio-group-QERdn9sK.js";/* empty css                 */import"./check-CVOMYkmp.js";import"./circle-DndRbW_8.js";import"./RadioIndicator-CCLCTSUx.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
