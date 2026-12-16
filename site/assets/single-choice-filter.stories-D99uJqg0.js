import{j as i,r as m}from"./iframe-snrmB4nh.js";import{S as l,F as p}from"./single-choice-filter-BXfRlRxG.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BDAngUZ_.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BdzXuVy3.js";import"./createLucideIcon-DuQp4mt0.js";import"./AccordionPanel-CDJSIrhx.js";import"./useControlled-B-V1rsjm.js";import"./useIsoLayoutEffect-BFc0fVzT.js";import"./useRenderElement-BMqBeobL.js";import"./CompositeList-CqRHrgo3.js";import"./useCompositeListItem-az_r8ML9.js";import"./useBaseUiId-DGqih4xV.js";import"./reason-parts-DZjOfIx7.js";import"./useCollapsiblePanel-CueecEFS.js";import"./useTransitionStatus-BVZuZOle.js";import"./useAnimationFrame-D51Dap7G.js";import"./useOnMount-DDNdZcNC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BBQymEmj.js";import"./useValueAsRef-xzBFxz3Q.js";import"./useOpenChangeComplete-8_2FpptF.js";import"./index-CRwRjB5t.js";import"./index-BoHotjR1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DmX1Tacp.js";import"./RadioGroup-CYsGET8h.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-vpQ6DKhP.js";import"./CompositeRoot-DO4oAPxF.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DfNlpfU_.js";import"./CompositeItem-ylrisGby.js";import"./useCompositeItem-DmJJGusS.js";import"./FieldItemContext-xbEu0xNm.js";import"./useAriaLabelledBy-DQYqQr0q.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B-WYrg0W.js";import"./radio-group-CsxPg5RU.js";/* empty css                 */import"./check-CS1AiAnR.js";import"./circle-BU8CzrFz.js";import"./RadioIndicator-Bi0EOAt0.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
