import{j as i,r as m}from"./iframe-D4FN-dFz.js";import{S as l,F as p}from"./single-choice-filter-BN3jhbQY.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-w2kyKK0b.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BCL4SIhS.js";import"./createLucideIcon-fEdrQZyt.js";import"./AccordionPanel-B6Pq5JrN.js";import"./useControlled-BExpQlMf.js";import"./useIsoLayoutEffect-CYmnBHZB.js";import"./useRenderElement-JJiiO2Gq.js";import"./CompositeList-CngpLMJj.js";import"./useCompositeListItem-DHwoEFeT.js";import"./useBaseUiId-gNOCGpCa.js";import"./reason-parts-BFgLoe3v.js";import"./useCollapsiblePanel-9cTGv5TZ.js";import"./useTransitionStatus-Byvs-D6x.js";import"./useAnimationFrame-BRrNyAFQ.js";import"./useOnMount-CFN17OAg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-pySOVBKV.js";import"./useValueAsRef-BdtEkinx.js";import"./useOpenChangeComplete-CKQO99Gy.js";import"./index-8QkxZiPn.js";import"./index-BcOO-J27.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-C4T2Vj-P.js";import"./RadioGroup-C8lL3Zt2.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-NYPfN9gT.js";import"./CompositeRoot-BN2oXKi7.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-Cq8s09aO.js";import"./CompositeItem-Cx7HA1E1.js";import"./useCompositeItem-Bc3AvRws.js";import"./FieldItemContext-CXq41jSD.js";import"./useAriaLabelledBy-DsX02KH3.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CIFlIzDu.js";import"./radio-group-F9kMb8uB.js";/* empty css                 */import"./check-BmdyeBoV.js";import"./circle-C1PMgDb1.js";import"./RadioIndicator-B8oVgTpI.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
