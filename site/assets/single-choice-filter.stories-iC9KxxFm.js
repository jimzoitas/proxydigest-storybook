import{j as i,r as m}from"./iframe-BmByrr4k.js";import{S as l,F as p}from"./single-choice-filter-Boh-pOvD.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BGyfIL6T.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DhyTJcl-.js";import"./createLucideIcon-BQUw3Uu4.js";import"./AccordionPanel-qvh1I9DU.js";import"./useControlled-CSDMzOHY.js";import"./useIsoLayoutEffect-y9zYCbI9.js";import"./useRenderElement-CfYZvgoT.js";import"./CompositeList-BeyQfYhf.js";import"./useCompositeListItem-CDS4PSal.js";import"./useBaseUiId-jbywS4kT.js";import"./reason-parts-BifPFf0I.js";import"./useCollapsiblePanel-BIGZHJsK.js";import"./useTransitionStatus-HDGJAzXy.js";import"./useAnimationFrame-BZ3rQzxo.js";import"./useOnMount-YcWfIKnH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DQdmNlAx.js";import"./useValueAsRef-C9YDvKq3.js";import"./useOpenChangeComplete-BcmCRlcX.js";import"./index-DmV6dYil.js";import"./index-CwVL2OWv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DROOd3Sf.js";import"./RadioGroup-Bhfb8uIr.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BHmC5-LJ.js";import"./CompositeRoot-D7hm4dNQ.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-D1rFwH0B.js";import"./CompositeItem-a6cN4k-v.js";import"./useCompositeItem-CSwoCo8e.js";import"./FieldItemContext-fKNoVA-C.js";import"./useAriaLabelledBy-D9iv8zwg.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-D7Iobklf.js";import"./radio-group-CQWzhqkq.js";/* empty css                 */import"./check-CfdZ-wkW.js";import"./circle-hJ3NIm2h.js";import"./RadioIndicator-QQj61BBy.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
