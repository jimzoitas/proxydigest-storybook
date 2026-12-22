import{j as i,r as m}from"./iframe-C9kyDLak.js";import{S as l,F as p}from"./single-choice-filter-fsY1MTho.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DLqC0wSi.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CJ6GU29a.js";import"./createLucideIcon-BILgxSsM.js";import"./AccordionPanel-BEMzlnKA.js";import"./useControlled-Cz2-l14n.js";import"./useIsoLayoutEffect-BRJ0hqLr.js";import"./useRenderElement-BV_AmwIZ.js";import"./CompositeList-BHTb_unV.js";import"./useCompositeListItem-D9fwf8H6.js";import"./useBaseUiId-8DMnT8Xl.js";import"./reason-parts-wLgSaeYG.js";import"./useCollapsiblePanel-fMLBCCkV.js";import"./useTransitionStatus-cpNJ4szW.js";import"./useAnimationFrame-F7KqrRKg.js";import"./useOnMount-C6c1ulyM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-UlYdhenw.js";import"./useValueAsRef-Boe7ZaRZ.js";import"./useOpenChangeComplete-BQMJpK2g.js";import"./index-DocPYfrI.js";import"./index-BJjGHOi-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CxKxErws.js";import"./RadioGroup-OPrP7rD1.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-Cstv9Z8j.js";import"./CompositeRoot-D-7ARkM-.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DpBnrGfh.js";import"./CompositeItem-DNVgdirJ.js";import"./useCompositeItem-CgaYpUeu.js";import"./FieldItemContext-OeMls-pJ.js";import"./useAriaLabelledBy-De5qLLdy.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-SpsJ_4E-.js";import"./radio-group-t6i-6os8.js";/* empty css                 */import"./check-DUQEEa3X.js";import"./circle-BZmOcC7h.js";import"./RadioIndicator-C2SKcgpf.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
